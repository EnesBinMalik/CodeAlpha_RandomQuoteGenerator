/**
 * CodeAlpha_RandomQuoteGenerator — veri katmanı
 * ------------------------------------------------------------------
 * 30 küratörlü alıntı, kategori tanımları ve iki dilli arayüz metinleri.
 * Uygulama hiçbir ağ isteğine veya harici API'ye bağlı değildir; bu dosya
 * tek veri kaynağıdır (single source of truth).
 *
 * Alıntı şeması:
 *   id       → kalıcı, dil bağımsız kimlik (localStorage'da bu tutulur)
 *   category → 'science' | 'philosophy' | 'literature' | 'technology'
 *   year     → alıntının tarihi (yaklaşık tarihler "c." ile işaretlenir)
 *   author   → alıntı sahibi
 *   en / tr  → { text, role } — metin ve unvan çevirisi
 */

/** @typedef {'science' | 'philosophy' | 'literature' | 'technology'} CategoryId */

export const CATEGORIES = /** @type {const} */ ([
  'science',
  'philosophy',
  'literature',
  'technology',
]);

/** @type {ReadonlyArray<{id: CategoryId, accent: string}>} */
export const CATEGORY_META = [
  { id: 'science', accent: '#0f766e' },
  { id: 'philosophy', accent: '#7c3aed' },
  { id: 'literature', accent: '#b4471f' },
  { id: 'technology', accent: '#0369a1' },
];

export const QUOTES = [
  {
    id: 'einstein-imagination',
    category: 'science',
    year: '1929',
    author: 'Albert Einstein',
    en: {
      text: 'Imagination is more important than knowledge. Knowledge is limited. Imagination encircles the world.',
      role: 'Theoretical Physicist',
    },
    tr: {
      text: 'Hayal gücü bilgiden daha önemlidir. Bilgi sınırlıdır; hayal gücü ise tüm dünyayı kuşatır.',
      role: 'Kuramsal Fizikçi',
    },
  },
  {
    id: 'einstein-questioning',
    category: 'science',
    year: '1955',
    author: 'Albert Einstein',
    en: {
      text: 'The important thing is not to stop questioning. Curiosity has its own reason for existing.',
      role: 'Theoretical Physicist',
    },
    tr: {
      text: 'Önemli olan sorgulamayı bırakmamaktır. Merakın kendi var oluş nedeni vardır.',
      role: 'Kuramsal Fizikçi',
    },
  },
  {
    id: 'curie-work',
    category: 'science',
    year: '1894',
    author: 'Marie Curie',
    en: {
      text: 'One never notices what has been done; one can only see what remains to be done.',
      role: 'Physicist & Chemist',
    },
    tr: {
      text: 'İnsan bugüne kadar yapılanları fark etmez; yalnızca geriye kalan yapılacak işleri görür.',
      role: 'Fizikçi ve Kimyager',
    },
  },
  {
    id: 'curie-fear',
    category: 'science',
    year: '1903',
    author: 'Marie Curie',
    en: {
      text: 'Nothing in life is to be feared, it is only to be understood. Now is the time to understand more, so that we may fear less.',
      role: 'Physicist & Chemist',
    },
    tr: {
      text: 'Hayatta hiçbir şeyden korkulmamalı, yalnızca anlaşılmalıdır. Daha az korkmak için şimdi daha çok anlama zamanıdır.',
      role: 'Fizikçi ve Kimyager',
    },
  },
  {
    id: 'newton-giants',
    category: 'science',
    year: '1675',
    author: 'Isaac Newton',
    en: {
      text: 'If I have seen further it is by standing on the shoulders of Giants.',
      role: 'Mathematician & Physicist',
    },
    tr: {
      text: 'Eğer daha uzağı görebildiysem, bunu devlerin omuzlarına basarak başardım.',
      role: 'Matematikçi ve Fizikçi',
    },
  },
  {
    id: 'galileo-reason',
    category: 'science',
    year: '1615',
    author: 'Galileo Galilei',
    en: {
      text: 'I do not feel obliged to believe that the same God who has endowed us with sense, reason, and intellect has intended us to forgo their use.',
      role: 'Astronomer & Physicist',
    },
    tr: {
      text: 'Bize duyu, akıl ve zekâ bahşeden Tanrı’nın, bunları kullanmaktan vazgeçmemizi istediğine inanmak zorunda hissetmiyorum.',
      role: 'Astronom ve Fizikçi',
    },
  },
  {
    id: 'tesla-planter',
    category: 'science',
    year: '1900',
    author: 'Nikola Tesla',
    en: {
      text: 'The scientific man does not aim at an immediate result. His work is like that of the planter — for the future.',
      role: 'Electrical Engineer & Inventor',
    },
    tr: {
      text: 'Bilim insanı anlık bir sonuç hedeflemez. Onun çalışması, geleceğe tohum eken bir çiftçinin emeği gibidir.',
      role: 'Elektrik Mühendisi ve Mucit',
    },
  },
  {
    id: 'pasteur-chance',
    category: 'science',
    year: '1854',
    author: 'Louis Pasteur',
    en: {
      text: 'In the fields of observation chance favors only the prepared mind.',
      role: 'Chemist & Microbiologist',
    },
    tr: {
      text: 'Gözlem alanında şans, yalnızca hazırlıklı olan zihinlere güler.',
      role: 'Kimyager ve Mikrobiyolog',
    },
  },
  {
    id: 'darwin-hour',
    category: 'science',
    year: '1836',
    author: 'Charles Darwin',
    en: {
      text: 'A man who dares to waste one hour of time has not discovered the value of life.',
      role: 'Naturalist',
    },
    tr: {
      text: 'Bir saatlik zamanı boşa harcamaya cesaret eden kişi, yaşamın değerini henüz keşfetmemiştir.',
      role: 'Doğa Bilimci',
    },
  },
  {
    id: 'ataturk-science',
    category: 'science',
    year: '1924',
    author: 'Mustafa Kemal Atatürk',
    en: {
      text: 'The truest guide in life is science.',
      role: 'Founder of the Republic of Türkiye',
    },
    tr: {
      text: 'Hayatta en hakiki mürşit ilimdir.',
      role: 'Türkiye Cumhuriyeti Kurucusu',
    },
  },
  {
    id: 'socrates-examined',
    category: 'philosophy',
    year: '399 BCE',
    author: 'Socrates',
    en: {
      text: 'The unexamined life is not worth living.',
      role: 'Classical Greek Philosopher',
    },
    tr: {
      text: 'Sorgulanmamış bir hayat yaşamaya değmez.',
      role: 'Antik Yunan Filozofu',
    },
  },
  {
    id: 'aristotle-know',
    category: 'philosophy',
    year: 'c. 350 BCE',
    author: 'Aristotle',
    en: {
      text: 'All men by nature desire to know.',
      role: 'Greek Philosopher',
    },
    tr: {
      text: 'Bütün insanlar doğaları gereği bilmek ister.',
      role: 'Yunan Filozofu',
    },
  },
  {
    id: 'aurelius-be-one',
    category: 'philosophy',
    year: 'c. 175 CE',
    author: 'Marcus Aurelius',
    en: {
      text: 'Waste no more time arguing about what a good man should be. Be one.',
      role: 'Roman Emperor & Stoic Philosopher',
    },
    tr: {
      text: 'İyi bir insanın nasıl olması gerektiğini tartışarak daha fazla vakit kaybetme. Öyle biri ol.',
      role: 'Roma İmparatoru ve Stoacı Filozof',
    },
  },
  {
    id: 'aurelius-retreat',
    category: 'philosophy',
    year: 'c. 175 CE',
    author: 'Marcus Aurelius',
    en: {
      text: 'Nowhere can man find a quieter or more untroubled retreat than in his own soul.',
      role: 'Roman Emperor & Stoic Philosopher',
    },
    tr: {
      text: 'İnsan, kendi ruhundan daha sakin ve huzurlu bir sığınağı hiçbir yerde bulamaz.',
      role: 'Roma İmparatoru ve Stoacı Filozof',
    },
  },
  {
    id: 'seneca-imagination',
    category: 'philosophy',
    year: 'c. 65 CE',
    author: 'Seneca',
    en: {
      text: 'We suffer more often in imagination than in reality.',
      role: 'Roman Stoic Philosopher',
    },
    tr: {
      text: 'Gerçekte olduğundan daha çok hayal gücümüzde acı çekeriz.',
      role: 'Romalı Stoacı Filozof',
    },
  },
  {
    id: 'seneca-time',
    category: 'philosophy',
    year: 'c. 49 CE',
    author: 'Seneca',
    en: {
      text: 'It is not that we have a short time to live, but that we waste a lot of it.',
      role: 'Roman Stoic Philosopher',
    },
    tr: {
      text: 'Yaşamak için sahip olduğumuz zaman kısa değil; asıl mesele, onun büyük bölümünü boşa harcamamızdır.',
      role: 'Romalı Stoacı Filozof',
    },
  },
  {
    id: 'epictetus-judgements',
    category: 'philosophy',
    year: 'c. 125 CE',
    author: 'Epictetus',
    en: {
      text: 'It is not events that disturb people, it is their judgements concerning them.',
      role: 'Stoic Philosopher',
    },
    tr: {
      text: 'İnsanları rahatsız eden olayların kendisi değil, o olaylar hakkındaki yargılarıdır.',
      role: 'Stoacı Filozof',
    },
  },
  {
    id: 'descartes-books',
    category: 'philosophy',
    year: '1637',
    author: 'René Descartes',
    en: {
      text: 'Reading all good books is like a conversation with the finest minds of past centuries.',
      role: 'Philosopher & Mathematician',
    },
    tr: {
      text: 'İyi kitaplar okumak, geçmiş yüzyılların en seçkin zihinleriyle sohbet etmek gibidir.',
      role: 'Filozof ve Matematikçi',
    },
  },
  {
    id: 'kant-two-things',
    category: 'philosophy',
    year: '1788',
    author: 'Immanuel Kant',
    en: {
      text: 'Two things fill the mind with ever new and increasing admiration and awe: the starry heavens above me and the moral law within me.',
      role: 'Enlightenment Philosopher',
    },
    tr: {
      text: 'İki şey zihnimi her geçen gün artan bir hayranlık ve huşuyla doldurur: üzerimdeki yıldızlı gökler ve içimdeki ahlak yasası.',
      role: 'Aydınlanma Filozofu',
    },
  },
  {
    id: 'bacon-power',
    category: 'literature',
    year: '1597',
    author: 'Francis Bacon',
    en: {
      text: 'Knowledge itself is power.',
      role: 'Philosopher & Essayist',
    },
    tr: {
      text: 'Bilginin kendisi güçtür.',
      role: 'Filozof ve Deneme Yazarı',
    },
  },
  {
    id: 'pascal-letter',
    category: 'literature',
    year: '1656',
    author: 'Blaise Pascal',
    en: {
      text: 'I have made this letter longer than usual because I have not had time to make it shorter.',
      role: 'Mathematician & Writer',
    },
    tr: {
      text: 'Bu mektubu her zamankinden uzun tuttum, çünkü kısaltacak vaktim olmadı.',
      role: 'Matematikçi ve Yazar',
    },
  },
  {
    id: 'goethe-apply',
    category: 'literature',
    year: '1821',
    author: 'Johann Wolfgang von Goethe',
    en: {
      text: 'Knowing is not enough; we must apply. Willing is not enough; we must do.',
      role: 'Poet & Polymath',
    },
    tr: {
      text: 'Bilmek yetmez, uygulamak gerekir. İstemek yetmez, yapmak gerekir.',
      role: 'Şair ve Bilge',
    },
  },
  {
    id: 'woolf-dined',
    category: 'literature',
    year: '1929',
    author: 'Virginia Woolf',
    en: {
      text: 'One cannot think well, love well, sleep well, if one has not dined well.',
      role: 'Modernist Novelist & Essayist',
    },
    tr: {
      text: 'İnsan iyi yemek yememişse iyi düşünemez, iyi sevemez ve iyi uyuyamaz.',
      role: 'Modernist Yazar ve Denemeci',
    },
  },
  {
    id: 'ataturk-peace',
    category: 'literature',
    year: '1931',
    author: 'Mustafa Kemal Atatürk',
    en: {
      text: 'Peace at home, peace in the world.',
      role: 'Founder of the Republic of Türkiye',
    },
    tr: {
      text: 'Yurtta sulh, cihanda sulh.',
      role: 'Türkiye Cumhuriyeti Kurucusu',
    },
  },
  {
    id: 'tolstoy-change',
    category: 'literature',
    year: '1869',
    author: 'Leo Tolstoy',
    en: {
      text: 'Everyone thinks of changing the world, but no one thinks of changing himself.',
      role: 'Novelist & Thinker',
    },
    tr: {
      text: 'Herkes dünyayı değiştirmeyi düşünür, ama kimse kendini değiştirmeyi düşünmez.',
      role: 'Romancı ve Düşünür',
    },
  },
  {
    id: 'lovelace-weaves',
    category: 'technology',
    year: '1843',
    author: 'Ada Lovelace',
    en: {
      text: 'The Analytical Engine weaves algebraic patterns just as the Jacquard loom weaves flowers and leaves.',
      role: 'Mathematician & First Computer Programmer',
    },
    tr: {
      text: 'Analitik Makine, tıpkı Jacquard dokuma tezgâhının çiçekler ve yapraklar dokuması gibi cebirsel örüntüler dokur.',
      role: 'Matematikçi ve İlk Bilgisayar Programcısı',
    },
  },
  {
    id: 'turing-distance',
    category: 'technology',
    year: '1950',
    author: 'Alan Turing',
    en: {
      text: 'We can only see a short distance ahead, but we can see plenty there that needs to be done.',
      role: 'Mathematician & Computer Scientist',
    },
    tr: {
      text: 'Önümüzdeki yolun yalnızca kısa bir kısmını görebiliyoruz; ancak orada bile yapılması gereken pek çok iş var.',
      role: 'Matematikçi ve Bilgisayar Bilimcisi',
    },
  },
  {
    id: 'knuth-optimization',
    category: 'technology',
    year: '1974',
    author: 'Donald Knuth',
    en: {
      text: 'Premature optimization is the root of all evil.',
      role: 'Computer Scientist',
    },
    tr: {
      text: 'Erken optimizasyon tüm kötülüklerin köküdür.',
      role: 'Bilgisayar Bilimcisi',
    },
  },
  {
    id: 'dijkstra-simplicity',
    category: 'technology',
    year: '1975',
    author: 'Edsger W. Dijkstra',
    en: {
      text: 'Simplicity is prerequisite for reliability.',
      role: 'Computer Scientist',
    },
    tr: {
      text: 'Sadelik, güvenilirliğin ön koşuludur.',
      role: 'Bilgisayar Bilimcisi',
    },
  },
  {
    id: 'torvalds-code',
    category: 'technology',
    year: '2000',
    author: 'Linus Torvalds',
    en: {
      text: 'Talk is cheap. Show me the code.',
      role: 'Creator of Linux',
    },
    tr: {
      text: 'Lafla peynir gemisi yürümez. Bana kodu göster.',
      role: 'Linux’un Yaratıcısı',
    },
  },
];

/** Kategori kimliğinden alıntı sayısı. */
export const CATEGORY_COUNTS = CATEGORIES.reduce((acc, category) => {
  acc[category] = QUOTES.filter((quote) => quote.category === category).length;
  return acc;
}, /** @type {Record<string, number>} */ ({}));

/**
 * Arayüz metinleri. `{n}` ve `{total}` yer tutucuları çalışma zamanında doldurulur.
 * @type {Record<'en' | 'tr', Record<string, string>>}
 */
export const UI_COPY = {
  en: {
    documentTitle: 'Quote Archive — Random Quote Generator',
    brand: 'Quote Archive',
    eyebrow: 'CodeAlpha · App Development · Task 2',
    titleLead: 'Random',
    titleAccent: 'Quote Generator',
    lede: 'Thirty curated lines from science, philosophy, literature and technology — one at a time, without repeats.',
    skipLink: 'Skip to the quote',
    filtersLabel: 'Filter quotes by category',
    catAll: 'All',
    catScience: 'Science',
    catPhilosophy: 'Philosophy',
    catLiterature: 'Literature',
    catTechnology: 'Technology',
    savedFilter: 'Saved',
    savedFilterLabel: 'Show only saved quotes',
    newQuote: 'New quote',
    copy: 'Copy',
    copied: 'Copied',
    copyLabel: 'Copy this quote to the clipboard',
    share: 'Share',
    shareLabel: 'Share this quote',
    save: 'Save',
    saveLabel: 'Save this quote',
    unsaveLabel: 'Remove this quote from saved',
    prevLabel: 'Previous quote',
    explored: 'Explored',
    reset: 'Reset',
    resetLabel: 'Reset explored progress',
    resetToast: 'Progress reset.',
    archiveComplete: 'Archive complete — the deck reshuffled.',
    savedToast: 'Saved to your collection.',
    unsavedToast: 'Removed from your collection.',
    copyToast: 'Quote copied to the clipboard.',
    copyFailedToast: 'Copy failed — please select the text manually.',
    shareToast: 'Quote ready to share.',
    shareFailedToast: 'Sharing is not available in this browser.',
    savedEmptyTitle: 'Nothing saved yet',
    savedEmptyBody: 'Use the bookmark on any quote to build a personal collection.',
    browseAll: 'Browse all quotes',
    emptyTitle: 'No quotes here yet',
    emptyBody: 'Try another category, or browse the whole archive.',
    keyboardSpace: 'new quote',
    keyboardPrev: 'previous',
    keyboardCopy: 'copy',
    keyboardSave: 'save',
    keyboardTheme: 'theme',
    themeLabel: 'Switch between light and dark theme',
    languageLabel: 'Interface language',
    footerCredit: 'Designed & engineered by Enes Öztürk',
    footerMeta: 'CodeAlpha — App Development Internship · Task 2',
    indexOf: '{n} / {total}',
    exploredOf: '{n} of {total}',
  },
  tr: {
    documentTitle: 'Söz Arşivi — Rastgele Söz Üreticisi',
    brand: 'Söz Arşivi',
    eyebrow: 'CodeAlpha · Uygulama Geliştirme · Görev 2',
    titleLead: 'Rastgele',
    titleAccent: 'Söz Üreticisi',
    lede: 'Bilim, felsefe, edebiyat ve teknolojiden otuz özenle seçilmiş alıntı — tek tek, tekrar etmeden.',
    skipLink: 'Alıntıya geç',
    filtersLabel: 'Alıntıları kategoriye göre filtrele',
    catAll: 'Tümü',
    catScience: 'Bilim',
    catPhilosophy: 'Felsefe',
    catLiterature: 'Edebiyat',
    catTechnology: 'Teknoloji',
    savedFilter: 'Kaydedilenler',
    savedFilterLabel: 'Yalnızca kaydedilen alıntıları göster',
    newQuote: 'Yeni söz',
    copy: 'Kopyala',
    copied: 'Kopyalandı',
    copyLabel: 'Bu alıntıyı panoya kopyala',
    share: 'Paylaş',
    shareLabel: 'Bu alıntıyı paylaş',
    save: 'Kaydet',
    saveLabel: 'Bu alıntıyı kaydet',
    unsaveLabel: 'Bu alıntıyı kaydedilenlerden çıkar',
    prevLabel: 'Önceki söz',
    explored: 'Keşfedilen',
    reset: 'Sıfırla',
    resetLabel: 'Keşfetme ilerlemesini sıfırla',
    resetToast: 'İlerleme sıfırlandı.',
    archiveComplete: 'Arşiv tamamlandı — deste yeniden karıştırıldı.',
    savedToast: 'Koleksiyonunuza kaydedildi.',
    unsavedToast: 'Koleksiyonunuzdan çıkarıldı.',
    copyToast: 'Alıntı panoya kopyalandı.',
    copyFailedToast: 'Kopyalama başarısız — metni elle seçebilirsiniz.',
    shareToast: 'Alıntı paylaşıma hazır.',
    shareFailedToast: 'Bu tarayıcıda paylaşım desteklenmiyor.',
    savedEmptyTitle: 'Henüz kayıt yok',
    savedEmptyBody: 'Kişisel bir koleksiyon oluşturmak için alıntılardaki yer imini kullanın.',
    browseAll: 'Tüm sözlere göz at',
    emptyTitle: 'Burada henüz söz yok',
    emptyBody: 'Başka bir kategori deneyin veya tüm arşive göz atın.',
    keyboardSpace: 'yeni söz',
    keyboardPrev: 'önceki',
    keyboardCopy: 'kopyala',
    keyboardSave: 'kaydet',
    keyboardTheme: 'tema',
    themeLabel: 'Açık ve koyu tema arasında geçiş yap',
    languageLabel: 'Arayüz dili',
    footerCredit: 'Tasarım ve geliştirme: Enes Öztürk',
    footerMeta: 'CodeAlpha — Uygulama Geliştirme Stajı · Görev 2',
    indexOf: '{n} / {total}',
    exploredOf: '{total} sözden {n} tanesi',
  },
};

/** Alıntı kimliğine göre hızlı arama. */
export const QUOTES_BY_ID = new Map(QUOTES.map((quote) => [quote.id, quote]));
