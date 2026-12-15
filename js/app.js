/**
 * CodeAlpha_RandomQuoteGenerator — uygulama katmanı
 * ------------------------------------------------------------------
 * Tek yönlü akış: kullanıcı eylemi → durum güncellemesi → ilgili bölgenin
 * yeniden çizimi → sürümlü zarfa yazma.
 *
 * Rastgelelik "torba" (bag) yöntemiyle yönetilir: havuzdaki her alıntı
 * gösterilmeden aynı alıntı ikinci kez gelmez; deste bitince yeniden
 * karıştırılır. Böylece "rastgele" hissi korunurken tekrar önlenir.
 */

import { QUOTES, QUOTES_BY_ID, UI_COPY } from './data.js';
import { onExternalChange, readStore, systemTheme, writeStore } from './storage.js';

const TRANSITION_MS = 170;
const COPY_FEEDBACK_MS = 1600;
const TOAST_MS = 2400;

/** @type {Record<string, HTMLElement>} */
const dom = {
  quoteCard: document.getElementById('quote-card'),
  quoteBody: document.getElementById('quote-body'),
  quoteText: document.getElementById('quote-text'),
  quoteAuthor: document.getElementById('quote-author'),
  quoteRole: document.getElementById('quote-role'),
  quoteCategory: document.getElementById('quote-category'),
  quoteYear: document.getElementById('quote-year'),
  quoteIndex: document.getElementById('quote-index'),
  saveBtn: document.getElementById('save-btn'),
  nextBtn: document.getElementById('next-btn'),
  prevBtn: document.getElementById('prev-btn'),
  copyBtn: document.getElementById('copy-btn'),
  copyLabel: document.getElementById('copy-label'),
  shareBtn: document.getElementById('share-btn'),
  emptyPanel: document.getElementById('empty-panel'),
  emptyTitle: document.getElementById('empty-title'),
  emptyBody: document.getElementById('empty-body'),
  savedCount: document.getElementById('saved-count'),
  progressValue: document.getElementById('progress-value'),
  progressTrack: document.getElementById('progress-track'),
  progressFill: document.getElementById('progress-fill'),
  keyboardHint: document.getElementById('keyboard-hint'),
  themeToggle: document.getElementById('theme-toggle'),
  toastRegion: document.getElementById('toast-region'),
  filterButtons: Array.from(document.querySelectorAll('[data-action="filter"]')),
  langButtons: Array.from(document.querySelectorAll('[data-action="lang"]')),
  savedToggle: /** @type {HTMLElement} */ (document.querySelector('[data-action="saved-toggle"]')),
};

const state = {
  /** @type {'en' | 'tr'} */
  lang: 'en',
  /** @type {'light' | 'dark'} */
  theme: 'light',
  /** @type {'all' | 'science' | 'philosophy' | 'literature' | 'technology'} */
  category: 'all',
  savedOnly: false,
  /** @type {string | null} */
  currentId: null,
  /** @type {string[]} */
  history: [],
  /** @type {string[]} */
  bag: [],
  /** @type {Set<string>} */
  favorites: new Set(),
  /** @type {Set<string>} */
  seen: new Set(),
};

/** @type {number | null} */
let renderTimer = null;
/** @type {number | null} */
let toastTimer = null;
/** @type {number | null} */
let copyTimer = null;

/* ------------------------------------------------------------------ */
/* Yardımcılar                                                         */
/* ------------------------------------------------------------------ */

/**
 * Aktif dildeki arayüz metnini döndürür.
 * @param {string} key
 */
function t(key) {
  return UI_COPY[state.lang][key] ?? UI_COPY.en[key] ?? key;
}

/**
 * Fisher–Yates ile adil karıştırma; girdi dizisini değiştirmez.
 * @template T
 * @param {T[]} items
 * @returns {T[]}
 */
function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * @param {number} value
 * @returns {string}
 */
function pad(value) {
  return String(value).padStart(2, '0');
}

/** @returns {boolean} */
function prefersReducedMotion() {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

/**
 * Tarayıcı diline göre başlangıç dili.
 * @returns {'en' | 'tr'}
 */
function detectLanguage() {
  const nav = (navigator.language || 'en').toLowerCase();
  return nav.startsWith('tr') ? 'tr' : 'en';
}

/**
 * Adresteki #q=<id> derin bağlantısını okur.
 * @returns {string | null}
 */
function readHashQuote() {
  const match = window.location.hash.match(/^#q=([a-z0-9-]+)$/i);
  if (!match) return null;
  const id = match[1];
  return QUOTES_BY_ID.has(id) ? id : null;
}

/* ------------------------------------------------------------------ */
/* Seçiciler                                                           */
/* ------------------------------------------------------------------ */

/**
 * Aktif kategori + "yalnızca kaydedilenler" filtresine göre havuz.
 * @returns {typeof QUOTES}
 */
function getPool() {
  let pool = state.category === 'all' ? QUOTES : QUOTES.filter((quote) => quote.category === state.category);
  if (state.savedOnly) {
    pool = pool.filter((quote) => state.favorites.has(quote.id));
  }
  return pool;
}

/** @returns {(typeof QUOTES)[number] | null} */
function getCurrentQuote() {
  return state.currentId ? QUOTES_BY_ID.get(state.currentId) ?? null : null;
}

/* ------------------------------------------------------------------ */
/* Kalıcılık                                                           */
/* ------------------------------------------------------------------ */

function persist() {
  writeStore({
    prefs: { lang: state.lang, theme: state.theme },
    favorites: [...state.favorites],
    seen: [...state.seen],
  });
}

/* ------------------------------------------------------------------ */
/* Çizim                                                              */
/* ------------------------------------------------------------------ */

/**
 * Alıntı kartını doldurur.
 * @param {{ animate?: boolean }} [options]
 */
function renderQuote({ animate = false } = {}) {
  const quote = getCurrentQuote();
  if (!quote) return;

  const pool = getPool();
  const index = pool.findIndex((item) => item.id === quote.id);
  const localized = quote[state.lang];

  const paint = () => {
    dom.quoteText.textContent = localized.text;
    dom.quoteAuthor.textContent = quote.author;
    dom.quoteRole.textContent = localized.role;
    dom.quoteYear.textContent = quote.year;
    dom.quoteCategory.textContent = t(`cat${quote.category.charAt(0).toUpperCase()}${quote.category.slice(1)}`);
    dom.quoteCategory.dataset.category = quote.category;
    dom.quoteIndex.textContent =
      index >= 0 ? `${pad(index + 1)} / ${pad(pool.length)}` : `${pad(1)} / ${pad(pool.length)}`;
    dom.quoteBody.classList.remove('is-leaving');
  };

  if (renderTimer !== null) {
    window.clearTimeout(renderTimer);
    renderTimer = null;
  }

  if (!animate || prefersReducedMotion()) {
    paint();
  } else {
    dom.quoteBody.classList.add('is-leaving');
    renderTimer = window.setTimeout(() => {
      paint();
      dom.quoteBody.classList.remove('is-leaving');
      renderTimer = null;
    }, TRANSITION_MS);
  }

  syncSaveButton();
  syncHistoryButtons();
  syncHash();
}

/** Yer imi düğmesini mevcut alıntıya göre günceller. */
function syncSaveButton() {
  const quote = getCurrentQuote();
  const isSaved = quote ? state.favorites.has(quote.id) : false;
  dom.saveBtn.setAttribute('aria-pressed', String(isSaved));
  dom.saveBtn.setAttribute('aria-label', isSaved ? t('unsaveLabel') : t('saveLabel'));
  dom.saveBtn.classList.toggle('is-saved', isSaved);
}

/** Geri düğmesini geçmişe göre etkinleştirir. */
function syncHistoryButtons() {
  dom.prevBtn.disabled = state.history.length === 0;
}

/** Adres çubuğunu geçerli alıntıyla eşitler (paylaşılabilir derin bağlantı). */
function syncHash() {
  if (!state.currentId) return;
  const nextHash = `#q=${state.currentId}`;
  if (window.location.hash === nextHash) return;
  try {
    window.history.replaceState(null, '', nextHash);
  } catch {
    /* file:// gibi kısıtlı bağlamlarda sessizce yoksay */
  }
}

/** Kaydedilen sayacını ve "kaydedilenler" filtresinin durumunu günceller. */
function renderSavedState() {
  dom.savedCount.textContent = String(state.favorites.size);
  dom.savedToggle.setAttribute('aria-pressed', String(state.savedOnly));
  dom.savedToggle.classList.toggle('is-active', state.savedOnly);
  syncSaveButton();
}

/** Keşfetme ilerlemesini çizer. */
function renderProgress() {
  const total = QUOTES.length;
  const explored = [...state.seen].filter((id) => QUOTES_BY_ID.has(id)).length;
  const label = t('exploredOf').replace('{n}', String(explored)).replace('{total}', String(total));

  dom.progressValue.textContent = label;
  dom.progressTrack.setAttribute('aria-valuemax', String(total));
  dom.progressTrack.setAttribute('aria-valuenow', String(explored));
  dom.progressTrack.setAttribute('aria-valuetext', label);
  dom.progressFill.style.width = `${total === 0 ? 0 : (explored / total) * 100}%`;
}

/** Boş durum panelini ve kart görünürlüğünü ayarlar. */
function renderEmptyState() {
  const isEmpty = getPool().length === 0;
  dom.quoteCard.hidden = isEmpty;
  dom.emptyPanel.hidden = !isEmpty;

  if (!isEmpty) return;
  dom.emptyTitle.textContent = state.savedOnly ? t('savedEmptyTitle') : t('emptyTitle');
  dom.emptyBody.textContent = state.savedOnly ? t('savedEmptyBody') : t('emptyBody');
}

/** Kategori ve dil düğmelerinin basılı durumunu eşitler. */
function renderControls() {
  dom.filterButtons.forEach((btn) => {
    const isActive = btn.getAttribute('data-category') === state.category;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  dom.langButtons.forEach((btn) => {
    const isActive = btn.getAttribute('data-lang') === state.lang;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  dom.themeToggle.setAttribute('aria-pressed', String(state.theme === 'dark'));
}

/** Klavye ipucu satırını yerelleştirilmiş kbd öğeleriyle kurar. */
function renderKeyboardHint() {
  /**
   * @param {string} label
   * @param {string} [word]
   */
  const key = (label, word) => {
    const wrapper = document.createElement('span');
    wrapper.className = 'keyboard-hint__item';
    const kbd = document.createElement('kbd');
    kbd.textContent = label;
    wrapper.append(kbd);
    if (word) wrapper.append(document.createTextNode(` ${word}`));
    return wrapper;
  };

  dom.keyboardHint.replaceChildren(
    key('Space', t('keyboardSpace')),
    key('←', t('keyboardPrev')),
    key('C', t('keyboardCopy')),
    key('S', t('keyboardSave')),
    key('T', t('keyboardTheme')),
  );
}

/**
 * Tüm yerelleştirilmiş metinleri ve ARIA etiketlerini uygular.
 * @param {{ persistPrefs?: boolean }} [options]
 */
function renderLanguage({ persistPrefs = false } = {}) {
  document.documentElement.lang = state.lang;
  document.title = t('documentTitle');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    if (key) el.setAttribute('aria-label', t(key));
  });

  dom.copyLabel.textContent = dom.copyBtn.classList.contains('is-copied') ? t('copied') : t('copy');
  renderKeyboardHint();
  renderControls();
  syncSaveButton();

  if (persistPrefs) persist();
}

/**
 * Temayı DOM'a uygular (kalıcılığı çağıran tarafla yönetilir).
 * @param {'light' | 'dark'} theme
 */
function applyThemeDom(theme) {
  state.theme = theme;
  document.documentElement.dataset.theme = theme;
  document.documentElement.classList.toggle('is-dark', theme === 'dark');
  dom.themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
}

/* ------------------------------------------------------------------ */
/* Eylemler                                                            */
/* ------------------------------------------------------------------ */

/**
 * Havuzdan bir sonraki alıntıyı seçer ve çizer.
 * @param {{ resetHistory?: boolean, suppressToast?: boolean }} [options]
 */
function nextQuote({ resetHistory = false, suppressToast = false } = {}) {
  const pool = getPool();

  if (pool.length === 0) {
    renderEmptyState();
    return;
  }

  if (resetHistory) state.history = [];

  if (state.bag.length === 0) {
    state.bag = shuffle(pool.map((quote) => quote.id));

    // Yeni turda, ekranda duran sözün hemen tekrar gelmemesi için o kimlik
    // destenin sonuna (pop ile en son çekilecek konuma) taşınır. Böylece tur
    // havuzun tamamını içerir; tekrar ancak diğer sözler gösterildikten sonra
    // ve yeni turda mümkün olur.
    const currentIndex = state.bag.indexOf(state.currentId);
    if (currentIndex > 0) {
      const [currentId] = state.bag.splice(currentIndex, 1);
      state.bag.unshift(currentId);
    }

    if (!suppressToast && state.currentId) toast(t('archiveComplete'));
  }

  const nextId = state.bag.pop();
  if (!nextId) return;

  if (state.currentId && state.currentId !== nextId) {
    state.history.push(state.currentId);
  }

  state.currentId = nextId;
  state.seen.add(nextId);

  renderEmptyState();
  renderQuote({ animate: true });
  renderProgress();
  persist();
}

/** Geçmişteki bir önceki alıntıya döner. */
function prevQuote() {
  const previousId = state.history.pop();
  if (!previousId) return;

  state.currentId = previousId;
  state.seen.add(previousId);
  renderQuote({ animate: true });
  renderProgress();
  persist();
}

/**
 * @param {string} category
 */
function setCategory(category) {
  if (category === state.category) return;
  state.category = category;
  state.bag = [];
  state.history = [];
  renderControls();
  renderEmptyState();

  if (getPool().length === 0) {
    renderEmptyState();
    return;
  }
  nextQuote({ resetHistory: true, suppressToast: true });
}

function toggleSavedView() {
  state.savedOnly = !state.savedOnly;
  state.bag = [];
  state.history = [];
  renderSavedState();
  renderEmptyState();

  if (getPool().length === 0) return;
  nextQuote({ resetHistory: true, suppressToast: true });
}

/** Mevcut alıntıyı koleksiyona ekler / çıkarır. */
function toggleSaved() {
  const quote = getCurrentQuote();
  if (!quote) return;

  const wasSaved = state.favorites.has(quote.id);
  if (wasSaved) {
    state.favorites.delete(quote.id);
  } else {
    state.favorites.add(quote.id);
  }

  state.seen.add(quote.id);
  persist();
  renderSavedState();
  renderProgress();
  toast(wasSaved ? t('unsavedToast') : t('savedToast'));

  // "Yalnızca kaydedilenler" görünümünde kayıt kaldırıldıysa kart boş kalmasın.
  if (state.savedOnly && wasSaved) {
    state.bag = state.bag.filter((id) => id !== quote.id);
    state.history = state.history.filter((id) => state.favorites.has(id));
    renderEmptyState();

    if (getPool().length === 0) {
      renderQuote({ animate: false });
    } else {
      nextQuote({ suppressToast: true });
    }
  }
}

function toggleTheme() {
  const next = state.theme === 'dark' ? 'light' : 'dark';
  applyThemeDom(next);
  persist();
}

/**
 * @param {'en' | 'tr'} lang
 */
function setLanguage(lang) {
  if (lang === state.lang) return;
  state.lang = lang;
  renderLanguage({ persistPrefs: true });
  renderQuote({ animate: false });
  renderEmptyState();
  renderProgress();
}

function resetProgress() {
  state.seen.clear();
  state.bag = [];
  persist();
  renderProgress();
  toast(t('resetToast'));
}

function browseAll() {
  state.savedOnly = false;
  state.category = 'all';
  state.bag = [];
  state.history = [];
  renderSavedState();
  renderControls();
  renderEmptyState();
  nextQuote({ resetHistory: true, suppressToast: true });
}

/** Metni panoya kopyalar; Clipboard API yoksa seçim tabanlı yedeğe düşer. */
async function copyQuote() {
  const quote = getCurrentQuote();
  if (!quote) return;

  const text = `“${quote[state.lang].text}” — ${quote.author}`;
  let succeeded = false;

  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      succeeded = true;
    } catch {
      succeeded = false;
    }
  }

  if (!succeeded) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      succeeded = document.execCommand('copy');
    } catch {
      succeeded = false;
    }
    textarea.remove();
  }

  if (!succeeded) {
    toast(t('copyFailedToast'));
    return;
  }

  dom.copyBtn.classList.add('is-copied');
  dom.copyBtn.classList.remove('is-copying');
  dom.copyLabel.textContent = t('copied');
  toast(t('copyToast'));

  if (copyTimer !== null) window.clearTimeout(copyTimer);
  copyTimer = window.setTimeout(() => {
    dom.copyBtn.classList.remove('is-copied');
    dom.copyLabel.textContent = t('copy');
    copyTimer = null;
  }, COPY_FEEDBACK_MS);
}

/** Web Share API varsa onu, yoksa X paylaşım bağlantısını kullanır. */
async function shareQuote() {
  const quote = getCurrentQuote();
  if (!quote) return;

  const text = `“${quote[state.lang].text}” — ${quote.author}`;
  const url = window.location.href;

  if (navigator.share) {
    try {
      await navigator.share({ title: document.title, text, url });
      return;
    } catch (error) {
      if (error && /** @type {{name?: string}} */ (error).name === 'AbortError') return;
    }
  }

  const intent = `https://x.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
  const popup = window.open(intent, '_blank', 'noopener,noreferrer');
  if (!popup) {
    toast(t('shareFailedToast'));
    return;
  }
  toast(t('shareToast'));
}

/**
 * Kısa süreli bildirim gösterir.
 * @param {string} message
 */
function toast(message) {
  if (toastTimer !== null) window.clearTimeout(toastTimer);

  dom.toastRegion.replaceChildren();
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  dom.toastRegion.appendChild(el);

  window.requestAnimationFrame(() => el.classList.add('is-visible'));

  toastTimer = window.setTimeout(() => {
    el.classList.remove('is-visible');
    window.setTimeout(() => el.remove(), 260);
    toastTimer = null;
  }, TOAST_MS);
}

/* ------------------------------------------------------------------ */
/* Başlatma                                                            */
/* ------------------------------------------------------------------ */

function bindEvents() {
  document.addEventListener('click', (event) => {
    const trigger = /** @type {HTMLElement | null} */ (event.target)?.closest('[data-action]');
    if (!(trigger instanceof HTMLElement)) return;

    switch (trigger.dataset.action) {
      case 'next':
        nextQuote();
        break;
      case 'prev':
        prevQuote();
        break;
      case 'copy':
        void copyQuote();
        break;
      case 'share':
        void shareQuote();
        break;
      case 'save':
        toggleSaved();
        break;
      case 'filter':
        setCategory(trigger.dataset.category || 'all');
        break;
      case 'saved-toggle':
        toggleSavedView();
        break;
      case 'theme':
        toggleTheme();
        break;
      case 'lang': {
        const lang = trigger.dataset.lang;
        if (lang === 'en' || lang === 'tr') setLanguage(lang);
        break;
      }
      case 'reset':
        resetProgress();
        break;
      case 'browse-all':
        browseAll();
        break;
      default:
        break;
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;

    const target = event.target;
    if (
      target instanceof HTMLElement &&
      target.closest('input, textarea, select, [contenteditable="true"]')
    ) {
      return;
    }

    const onControl =
      target instanceof HTMLElement && target.closest('button, a[href], [role="button"]');

    switch (event.key) {
      case ' ':
      case 'ArrowRight':
      case 'Enter':
        if (onControl) return;
        event.preventDefault();
        nextQuote();
        break;
      case 'ArrowLeft':
        if (onControl) return;
        event.preventDefault();
        prevQuote();
        break;
      case 'c':
      case 'C':
        void copyQuote();
        break;
      case 's':
      case 'S':
        toggleSaved();
        break;
      case 't':
      case 'T':
        toggleTheme();
        break;
      default:
        break;
    }
  });

  window.addEventListener('hashchange', () => {
    const id = readHashQuote();
    if (!id || id === state.currentId) return;
    const target = QUOTES_BY_ID.get(id);
    if (!target) return;

    // Derin bağlantı, mevcut filtrede yoksa filtreyi genişletir.
    if (!getPool().some((quote) => quote.id === id)) {
      state.category = 'all';
      state.savedOnly = false;
      state.bag = [];
      state.history = [];
      renderControls();
      renderSavedState();
    }

    state.currentId = id;
    state.seen.add(id);
    renderEmptyState();
    renderQuote({ animate: false });
    renderProgress();
    persist();
  });

  onExternalChange((store) => {
    state.favorites = new Set(store.favorites.filter((id) => QUOTES_BY_ID.has(id)));
    state.seen = new Set(store.seen.filter((id) => QUOTES_BY_ID.has(id)));
    state.lang = store.prefs.lang ?? state.lang;
    applyThemeDom(store.prefs.theme ?? state.theme);
    renderLanguage();
    renderSavedState();
    renderQuote({ animate: false });
    renderEmptyState();
    renderProgress();
  });
}

function init() {
  const store = readStore();

  state.lang = store.prefs.lang ?? detectLanguage();
  state.theme = /** @type {'light' | 'dark'} */ (
    document.documentElement.dataset.theme || store.prefs.theme || systemTheme()
  );
  state.favorites = new Set(store.favorites.filter((id) => QUOTES_BY_ID.has(id)));
  state.seen = new Set(store.seen.filter((id) => QUOTES_BY_ID.has(id)));

  applyThemeDom(state.theme);
  bindEvents();
  renderLanguage();
  renderSavedState();

  const deepLinkedId = readHashQuote();
  if (deepLinkedId) {
    state.currentId = deepLinkedId;
    state.seen.add(deepLinkedId);
    renderEmptyState();
    renderQuote({ animate: false });
    renderProgress();
    persist();
  } else {
    nextQuote({ resetHistory: true, suppressToast: true });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
