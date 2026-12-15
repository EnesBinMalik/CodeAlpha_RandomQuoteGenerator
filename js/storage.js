/**
 * CodeAlpha_RandomQuoteGenerator — kalıcılık katmanı
 * ------------------------------------------------------------------
 * Tek bir sürümlü zarf (envelope) altında üç şey saklanır:
 *   1. prefs     → dil ve tema tercihi
 *   2. favorites → kaydedilen alıntı kimlikleri
 *   3. seen      → keşfedilen alıntı kimlikleri (ilerleme)
 *
 * Zarf biçimi ileride alan eklendiğinde `version` artırılarak taşınabilir.
 * Okuma sırasında tüm alanlar doğrulanır ve normalize edilir; bozuk bir
 * kayıt uygulamayı çökertmez, güvenli varsayılanlara düşer.
 */

export const STORAGE_KEY = 'codealpha_quotes_state_v1';
export const SCHEMA_VERSION = 1;

const VALID_LANGS = new Set(['en', 'tr']);
const VALID_THEMES = new Set(['light', 'dark']);

/** @typedef {{ lang: 'en' | 'tr' | null, theme: 'light' | 'dark' | null }} Prefs */

/**
 * Sürümlü zarfın boş hâli.
 * @returns {{ version: number, updatedAt: string | null, prefs: Prefs, favorites: string[], seen: string[] }}
 */
export function emptyStore() {
  return {
    version: SCHEMA_VERSION,
    updatedAt: null,
    prefs: { lang: null, theme: null },
    favorites: [],
    seen: [],
  };
}

/**
 * Depolama erişimi bazı tarayıcılarda (gizli sekme, katı gizlilik ayarları)
 * istisna fırlatabilir. Bu yardımcı, çağrıları güvenli hâle getirir.
 * @returns {Storage | null}
 */
function safeStorage() {
  try {
    const probe = '__codealpha_probe__';
    window.localStorage.setItem(probe, '1');
    window.localStorage.removeItem(probe);
    return window.localStorage;
  } catch {
    return null;
  }
}

/**
 * Bilinmeyen bir değeri tekil kimlik dizisine dönüştürür.
 * @param {unknown} value
 * @returns {string[]}
 */
function normalizeIdList(value) {
  if (!Array.isArray(value)) return [];
  const unique = new Set();
  for (const item of value) {
    if (typeof item === 'string' && item.trim().length > 0) {
      unique.add(item);
    }
  }
  return [...unique];
}

/**
 * Ham JSON'u güvenli bir zarf nesnesine dönüştürür.
 * @param {unknown} raw
 */
export function normalizeStore(raw) {
  const base = emptyStore();
  if (!raw || typeof raw !== 'object') return base;

  const record = /** @type {Record<string, unknown>} */ (raw);
  const prefs = record.prefs && typeof record.prefs === 'object' ? /** @type {Record<string, unknown>} */ (record.prefs) : {};

  return {
    version: SCHEMA_VERSION,
    updatedAt: typeof record.updatedAt === 'string' ? record.updatedAt : null,
    prefs: {
      lang: VALID_LANGS.has(/** @type {string} */ (prefs.lang)) ? /** @type {'en' | 'tr'} */ (prefs.lang) : null,
      theme: VALID_THEMES.has(/** @type {string} */ (prefs.theme))
        ? /** @type {'light' | 'dark'} */ (prefs.theme)
        : null,
    },
    favorites: normalizeIdList(record.favorites),
    seen: normalizeIdList(record.seen),
  };
}

/**
 * Zarfı okur. Depolama yoksa veya kayıt bozuksa boş zarf döner.
 * @returns {ReturnType<typeof emptyStore>}
 */
export function readStore() {
  const storage = safeStorage();
  if (!storage) return emptyStore();

  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return emptyStore();
    return normalizeStore(JSON.parse(raw));
  } catch {
    return emptyStore();
  }
}

/**
 * Verilen alanları mevcut zarfın üzerine yazar.
 * @param {Partial<{ prefs: Prefs, favorites: string[], seen: string[] }>} patch
 * @returns {boolean} yazma başarılı mı
 */
export function writeStore(patch) {
  const storage = safeStorage();
  if (!storage) return false;

  try {
    const current = readStore();
    const next = {
      version: SCHEMA_VERSION,
      updatedAt: new Date().toISOString(),
      prefs: patch.prefs ? normalizeStore({ prefs: patch.prefs }).prefs : current.prefs,
      favorites: patch.favorites ? normalizeIdList(patch.favorites) : current.favorites,
      seen: patch.seen ? normalizeIdList(patch.seen) : current.seen,
    };
    storage.setItem(STORAGE_KEY, JSON.stringify(next));
    return true;
  } catch {
    return false;
  }
}

/**
 * Yalnızca tarayıcıdaki zarfı siler (tema ve dil tercihi dahil).
 * @returns {void}
 */
export function clearStore() {
  const storage = safeStorage();
  if (!storage) return;
  try {
    storage.removeItem(STORAGE_KEY);
  } catch {
    /* yoksay */
  }
}

/**
 * Başka bir sekmede yapılan değişiklikleri dinler.
 * @param {(store: ReturnType<typeof emptyStore>) => void} handler
 * @returns {() => void} dinleyiciyi kaldırır
 */
export function onExternalChange(handler) {
  const listener = (event) => {
    if (event.key !== STORAGE_KEY) return;
    handler(readStore());
  };
  window.addEventListener('storage', listener);
  return () => window.removeEventListener('storage', listener);
}

/**
 * Sistemin koyu tema tercihini döndürür.
 * @returns {'light' | 'dark'}
 */
export function systemTheme() {
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}
