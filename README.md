# CodeAlpha Random Quote Generator

**CodeAlpha Sanal Uygulama Geliştirme Stajı — Görev 2** kapsamında geliştirilen; tekrar etmeyen rastgele alıntı akışı, iki dilli arayüz, kişisel koleksiyon ve karanlık tema sunan, bağımlılıksız bir web uygulaması.

**Geliştirici:** Enes Öztürk · **Depo:** [EnesBinMalik/CodeAlpha_RandomQuoteGenerator](https://github.com/EnesBinMalik/CodeAlpha_RandomQuoteGenerator) · **Canlı Demo:** [enesbinmalik.github.io/CodeAlpha_RandomQuoteGenerator](https://enesbinmalik.github.io/CodeAlpha_RandomQuoteGenerator/)

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white&style=flat-square)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white&style=flat-square)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black&style=flat-square)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Bağımlılık](https://img.shields.io/badge/bağımlılık-0-0f766e?style=flat-square)](https://github.com/EnesBinMalik/CodeAlpha_RandomQuoteGenerator)
[![Build](https://img.shields.io/badge/build-gerekmez-0284c7?style=flat-square)](https://github.com/EnesBinMalik/CodeAlpha_RandomQuoteGenerator)
[![Erişilebilirlik](https://img.shields.io/badge/erişilebilirlik-WCAG%20AA%20hedefi-7c3aed?style=flat-square)](https://www.w3.org/WAI/WCAG21/quickref/)
[![Lisans](https://img.shields.io/badge/lisans-MIT-111827?style=flat-square)](LICENSE)
[![Durum](https://img.shields.io/badge/durum-tamamlandı-16a34a?style=flat-square)](https://github.com/EnesBinMalik/CodeAlpha_RandomQuoteGenerator)
[![Sürüm](https://img.shields.io/badge/s%C3%BCr%C3%BCm-1.0.0-b4471f?style=flat-square)](#sürüm-geçmişi)

> **Canlı demo:** [enesbinmalik.github.io/CodeAlpha_RandomQuoteGenerator](https://enesbinmalik.github.io/CodeAlpha_RandomQuoteGenerator/) — kurulum gerekmez, doğrudan tarayıcıda açılır.

---

## İçindekiler

- [Genel Bakış](#genel-bakış)
- [Ekran Görüntüleri](#ekran-görüntüleri)
- [Öne Çıkan Özellikler](#öne-çıkan-özellikler)
- [Klavye Kısayolları](#klavye-kısayolları)
- [Mimari](#mimari)
- [Veri Modeli ve Depolama Şeması](#veri-modeli-ve-depolama-şeması)
- [Kurulum ve Çalıştırma](#kurulum-ve-çalıştırma)
- [CodeAlpha Görev 2 Uyumu](#codealpha-görev-2-uyumu)
- [Erişilebilirlik](#erişilebilirlik)
- [Performans ve Teknik Kararlar](#performans-ve-teknik-kararlar)
- [Doğrulama](#doğrulama)
- [Sürüm Geçmişi](#sürüm-geçmişi)
- [Yol Haritası](#yol-haritası)
- [Lisans](#lisans)

---

## Genel Bakış

**Random Quote Generator**, bilim, felsefe, edebiyat ve teknoloji tarihinden seçilmiş **30 alıntıyı** tek tek sunan bir "söz arşivi" uygulamasıdır. Her istekte havuzdan rastgele bir alıntı gelir; ancak aynı alıntı, arşivdeki diğer sözler tükenmeden ikinci kez gösterilmez. Deste bittiğinde otomatik olarak yeniden karıştırılır ve akış kesintisiz devam eder.

Uygulama; derleme adımı, paket yöneticisi, çatı (framework) veya sunucu tarafı gerektirmez. Yalnızca HTML, CSS ve modern JavaScript (ES Modules) ile yazılmıştır. Bu tercih, projenin herhangi bir statik sunucuda — ya da GitHub Pages üzerinde — olduğu gibi çalışmasını ve kodun okunabilir kalmasını sağlar.

| Sorun | Bu projedeki çözüm |
| --- | --- |
| Rastgele söz uygulamaları aynı alıntıyı tekrar tekrar gösteriyor | Fisher–Yates ile karıştırılan **torba (bag)** modeli; deste bitmeden tekrar yok |
| Alıntılar tek dilde ve dağınık kaynaklarda kalıyor | 30 sözün her biri için **İngilizce ve Türkçe** metin, yazar ve unvan |
| Beğenilen sözler kayboluyor | `localStorage` tabanlı kişisel koleksiyon ve "yalnızca kaydedilenler" görünümü |
| Hazır uygulamalar şişkin ve bağımlı | Sıfır bağımlılık, derleme gerektirmeyen ~2.900 satır okunabilir kod |
| Mobilde kullanım zor | 320 px'ten itibaren çalışan akışkan, tek sütuna inen düzen |

---

## Ekran Görüntüleri

Aşağıdaki iki görüntü 1600×1000 CSS pikselde, 1.25 cihaz piksel oranıyla (2000×1250) alınmıştır.

### 1. Çalışma modu — açık tema, İngilizce arayüz

![Çalışma modu: açık tema, alıntı kartı, kategori filtreleri ve keşfetme ilerlemesi](docs/ekran-1-calisma-modu.png)

`01 / 30` konumu, **Science** kategorisi ve 1929 tarihli alıntı; üstte kategori filtreleri, altta 12/30 keşfetme ilerlemesi ve klavye kısayolları.

### 2. Karanlık tema — Türkçe arayüz ve kaydedilmiş alıntı

![Karanlık tema: Türkçe arayüz, dolu yer imi ve 18/30 keşfetme ilerlemesi](docs/ekran-2-koleksiyon-tema.png)

**Söz Arşivi** markası, `26 / 30` konumu, dolu yer imi (alıntı koleksiyonda), **Kaydedilenler 3** sayacı ve karanlık temada 18/30 ilerleme.

---

## Öne Çıkan Özellikler

### Tekrar etmeyen rastgele akış

- **Torba modeli:** Havuzdaki tüm kimlikler Fisher–Yates ile karıştırılır ve sırayla tüketilir; aynı söz, deste bitmeden tekrar gelmez.
- **Ardışık tekrar koruması:** Yeni deste kurulurken ekrandaki söz destenin sonuna taşınır; böylece "Yeni söz" iki kez üst üste aynı alıntıyı getirmez.
- **Deste tamamlandığında** kısa bir bildirim gösterilir ve arşiv yeniden karıştırılır.
- **Geçmiş:** `←` düğmesi veya `ArrowLeft`, ziyaret edilen sözler arasında geri gider.

### Kategori filtreleri

| Kategori | Söz sayısı | Örnek yazarlar |
| --- | --- | --- |
| **Science** · Bilim | 10 | Einstein, Curie, Newton, Galileo, Tesla, Darwin, Atatürk |
| **Philosophy** · Felsefe | 9 | Sokrates, Aristoteles, Marcus Aurelius, Seneca, Epiktetos, Kant |
| **Literature** · Edebiyat | 6 | Bacon, Pascal, Goethe, Woolf, Tolstoy, Atatürk |
| **Technology** · Teknoloji | 5 | Ada Lovelace, Turing, Knuth, Dijkstra, Torvalds |

Filtre değiştiğinde havuz ve sayaç (`03 / 09` gibi) anında yeniden hesaplanır; filtreye uygun söz yoksa eyleme dönük boş durum paneli gösterilir.

### Kişisel koleksiyon

- Her alıntı, kartın sağ üstündeki **yer imi** ile kaydedilir; durum `aria-pressed` ve dolgulu ikonla bildirilir.
- **Kaydedilenler** düğmesi yalnızca kaydedilen sözleri gösterir ve sayaçta toplamı taşır.
- Koleksiyondan çıkarma, "yalnızca kaydedilenler" görünümündeyken listeyi boşaltırsa boş durum paneli devreye girer.
- Tüm değişiklikler anında `localStorage` içine yazılır; sayfa yenilense bile koleksiyon korunur.

### İki dilli arayüz (EN / TR)

- Üst çubuktaki **EN / TR** anahtarı arayüzü, alıntı metnini, yazar unvanını, kategori adlarını, düğme etiketlerini ve `document.title` değerini birlikte çevirir.
- `document.documentElement.lang` güncellenir; ekran okuyucular doğru telaffuz kuralını kullanır.
- Dil tercihi saklanır; ilk açılışta tarayıcı dili Türkçe ise arayüz Türkçe başlar.
- Alıntıların İngilizce ve Türkçe metinleri birbirinin çevirisi değil, aynı fikrin iki dildeki doğal karşılığıdır.

### Açık ve karanlık tema

- CSS değişkenleriyle tanımlı tek palet; `html.is-dark` sınıfıyla anında geçiş yapılır.
- Tema tercihi, ilk boyamadan **önce** satır içi bir betikle uygulanır; yanlış paletin görünmesi (FOUC) engellenir.
- Tercih yoksa işletim sisteminin `prefers-color-scheme` ayarı izlenir.

### Paylaşım ve panoya kopyalama

- **Kopyala** düğmesi `“alıntı” — yazar` biçiminde metin üretir; Clipboard API yoksa `execCommand` tabanlı yedeğe düşer ve sonucu bildirimle duyurur.
- **Paylaş** düğmesi önce Web Share API'yi dener; desteklenmiyorsa X paylaşım bağlantısını yeni sekmede açar.
- Her alıntının kalıcı derin bağlantısı vardır (`#q=lovelace-weaves` gibi); adres çubuğu gezinmeyle eşitlenir ve bağlantı paylaşılabilir.

### Keşfetme ilerlemesi

- Görüntülenen her söz, arşivin tamamına göre ölçülür (`18 of 30`).
- İlerleme çubuğu `role="progressbar"`, `aria-valuenow` ve okunabilir `aria-valuetext` taşır.
- **Sıfırla** yalnızca keşfetme kaydını temizler; koleksiyon ve tercihler korunur.

---

## Klavye Kısayolları

| Tuş | Eylem | Kapsam |
| --- | --- | --- |
| `Space` / `→` / `Enter` | Yeni söz getir | Odak bir düğme veya bağlantıda değilken |
| `←` | Önceki söze dön | Odak bir düğme veya bağlantıda değilken |
| `C` | Alıntıyı panoya kopyala | Tüm sayfa |
| `S` | Alıntıyı kaydet / koleksiyondan çıkar | Tüm sayfa |
| `T` | Açık / karanlık tema | Tüm sayfa |
| `Tab` | Odak sırasıyla ilerle | Tüm sayfa |

Kısayollar; metin alanlarına yazarken, bir düğme/bağlantı odaktayken ve `Ctrl` / `Meta` / `Alt` basılıyken devre dışı kalır. Böylece hem tarayıcı kısayolları hem de form deneyimi bozulmaz.

---

## Mimari

Uygulama tek yönlü bir durum akışıyla çalışır: kullanıcı eylemi → durum güncellemesi → ilgili bölgenin yeniden çizimi → sürümlü zarfa yazma. Rastgelelik, ayrı bir "torba" durumuyla yönetilir; böylece çizim fonksiyonu yan etkisiz kalır.

```mermaid
flowchart LR
    A[Kullanıcı eylemi] --> B{Durum güncellemesi}
    B --> C[localStorage zarfı]
    B --> D[Yeniden çizim]
    D --> E[Alıntı kartı]
    D --> F[Filtreler ve sayaç]
    D --> G[İlerleme çubuğu]
    B --> H[Torba: Fisher-Yates]
    H --> E
```

```text
CodeAlpha_RandomQuoteGenerator/
├── index.html                  # Belge iskeleti, meta/OG etiketleri, tema ön yüklemesi
├── css/
│   └── styles.css              # Tasarım jetonları, bileşenler, duyarlı düzen, baskı
├── js/
│   ├── data.js                 # 30 alıntı, kategori meta verisi, iki dilli arayüz metinleri
│   ├── storage.js              # Sürümlü localStorage zarfı, doğrulama, sekmeler arası eşitleme
│   └── app.js                  # Durum, torba, çizim, olay delegasyonu, kısayollar, derin bağlantı
├── docs/
│   ├── ekran-1-calisma-modu.png
│   └── ekran-2-koleksiyon-tema.png
├── LICENSE
└── README.md
```

| Katman | Dosya | Sorumluluk |
| --- | --- | --- |
| Veri | `js/data.js` | Alıntı şeması, 30 kayıt, kategori meta verisi, `UI_COPY` sözlüğü |
| Kalıcılık | `js/storage.js` | Zarf okuma/yazma, alan normalizasyonu, `storage` olayı, sistem teması |
| Denetleyici | `js/app.js` | Durum, torba, seçiciler, çizim, olay delegasyonu, kısayollar |
| Görünüm | `css/styles.css` | Tema jetonları, bileşen stilleri, hareket, baskı ve duyarlı düzen |
| İskelet | `index.html` | Anlamsal yapı, erişilebilir başlıklar, statik kontroller |

**Tasarım kararları**

- **Çatı yok:** Uygulamanın tamamı üç modül ve bir stil dosyasından oluşur; `npm install` gerekmez, bakım maliyeti düşüktür.
- **Tek olay dinleyicisi:** Tüm tıklamalar `data-action` niteliği üzerinden belge düzeyinde delegasyonla karşılanır; yeniden çizim sonrası dinleyici yeniden bağlanmaz.
- **Durum → DOM:** Metinler `textContent` ile yazılır; alıntı verisi hiçbir zaman HTML olarak yorumlanmaz.
- **Yerelleştirme sözlüğü:** Arayüz metinleri `UI_COPY` altında toplanmıştır; `data-i18n` ve `data-i18n-aria` nitelikleri tek geçişte güncellenir.
- **Derin bağlantı:** `#q=<id>` biçimi, mevcut filtrede olmayan bir sözü açar; gerekirse filtreyi genişletir.

---

## Veri Modeli ve Depolama Şeması

Her alıntı; dil bağımsız bir kimlik, kategori, tarih, yazar ve iki dilde metin/unvan taşır.

```json
{
  "id": "lovelace-weaves",
  "category": "technology",
  "year": "1843",
  "author": "Ada Lovelace",
  "en": {
    "text": "The Analytical Engine weaves algebraic patterns just as the Jacquard loom weaves flowers and leaves.",
    "role": "Mathematician & First Computer Programmer"
  },
  "tr": {
    "text": "Analitik Makine, tıpkı Jacquard dokuma tezgâhının çiçekler ve yapraklar dokuması gibi cebirsel örüntüler dokur.",
    "role": "Matematikçi ve İlk Bilgisayar Programcısı"
  }
}
```

| Alan | Tip | Kural |
| --- | --- | --- |
| `id` | `string` | Tekil, kalıcı, dil bağımsız; `localStorage` bu kimliği saklar |
| `category` | `"science" \| "philosophy" \| "literature" \| "technology"` | Filtreler ve renk vurgusu bu değerden türetilir |
| `year` | `string` | Yaklaşık tarihler `c.` ile işaretlenir (`c. 175 CE`, `399 BCE`) |
| `author` | `string` | Alıntı sahibi; iki dilde ortak |
| `en` / `tr` | `{ text, role }` | Metin ve unvanın ilgili dildeki karşılığı |

`localStorage` içinde tutulan zarf:

```json
{
  "version": 1,
  "updatedAt": "2026-12-15T09:28:33.218Z",
  "prefs": { "lang": "tr", "theme": "dark" },
  "favorites": ["lovelace-weaves", "aurelius-be-one"],
  "seen": ["einstein-imagination", "curie-fear"]
}
```

| Anahtar | İçerik |
| --- | --- |
| `codealpha_quotes_state_v1` | Sürüm, güncelleme zamanı, tercihler, koleksiyon ve keşfetme kaydı |

Okuma sırasında tüm alanlar doğrulanır: bilinmeyen dil/tema değerleri yok sayılır, kimlik listeleri tekilleştirilir, geçersiz kayıtlar çalışma zamanında elenir. Bozuk bir kayıt uygulamayı çökertmez; güvenli varsayılanlara düşer. Şema sürümü `1` olarak sabittir ve ileride alan eklendiğinde `version` artırılarak taşınabilir.

---

## Kurulum ve Çalıştırma

**Gereksinimler:** Modern bir tarayıcı (Chrome, Edge, Firefox, Safari — ES Modules desteği). Derleme aracı veya paket yöneticisi gerekmez.

Uygulama ES Modules kullandığı için `file://` protokolü yerine bir statik sunucu ile açılmalıdır.

```bash
# 1) Depoyu klonlayın
git clone https://github.com/EnesBinMalik/CodeAlpha_RandomQuoteGenerator.git
cd CodeAlpha_RandomQuoteGenerator

# 2) Herhangi bir statik sunucu ile açın
python -m http.server 4173
# veya
npx serve . -l 4173
```

Ardından `http://localhost:4173` adresini ziyaret edin. VS Code kullanıyorsanız **Live Server** eklentisiyle de açabilirsiniz. GitHub Pages üzerindeki sürüm için kurulum gerekmez: [canlı demo](https://enesbinmalik.github.io/CodeAlpha_RandomQuoteGenerator/).

**İlk açılışta** 30 sözün tamamı havuza alınır ve rastgele bir söz gösterilir. Dil ve tema, tarayıcı tercihlerinden devralınır; **Sıfırla** yalnızca keşfetme ilerlemesini temizler.

---

## CodeAlpha Görev 2 Uyumu

| Görev beklentisi | Bu depodaki karşılığı |
| --- | --- |
| Rastgele alıntı üreten uygulama | Fisher–Yates tabanlı torba modeli ve tekrar koruması (`js/app.js`) |
| Alıntı gösterimi | Başlık, yazar, unvan, kategori ve tarih içeren kart (`index.html`) |
| Kullanıcı etkileşimi | Yeni söz, önceki söz, kategori filtreleri, kaydetme, kopyalama, paylaşma |
| Verilerin korunması | Sürümlü `localStorage` zarfı; koleksiyon, geçmiş, dil ve tema kalıcı |
| Temiz ve okunabilir kod | Üç ES modülü, JSDoc tipleri, yorumlanmış kritik bölümler |
| Duyarlı tasarım | 320 px–1600 px arası akışkan düzen; mobilde kaydırılabilir filtre çubuğu |
| Dokümantasyon | Bu README, iki ekran görüntüsü, MIT lisansı ve kurulum adımları |

---

## Erişilebilirlik

- Sayfa tek bir `h1`, anlamsal `main`, `header`, `footer` ve `nav` bölgeleriyle yapılandırılmıştır.
- "Alıntıya geç" atlama bağlantısı klavye kullanıcılarını doğrudan içerik bölgesine taşır.
- Tüm etkileşimli öğeler görünür `:focus-visible` halkasına sahiptir; odak hiçbir zaman gizlenmez.
- Alıntı bölgesi `aria-live="polite"` ve `aria-atomic="true"` ile ekran okuyuculara duyurulur.
- Yer imi ve filtre düğmeleri `aria-pressed`, dil anahtarı `aria-pressed`, ilerleme çubuğu `role="progressbar"` + `aria-valuenow` taşır.
- Dinamik düğme etiketleri (`Save this quote` / `Remove this quote from saved`) aktif dile göre güncellenir.
- Bildirimler `role="status"` + `aria-live="polite"` ile iletilir; renk tek başına anlam taşımaz.
- Renk paleti açık ve karanlık temada 4.5:1 metin kontrastını hedefler.
- `prefers-reduced-motion` tercih edildiğinde tüm geçişler ve kart animasyonu neredeyse anlık hâle gelir.
- Yazdırma stilinde gezinme ve eylem düğmeleri gizlenir; yalnızca alıntı kâğıda dökülür.

---

## Performans ve Teknik Kararlar

| Karar | Gerekçe |
| --- | --- |
| Çatı ve derleme adımı yok | İlk yüklemede yalnızca 3 küçük JS modülü, 1 CSS dosyası ve 1 HTML belgesi indirilir |
| Tek veri kaynağı | 30 alıntı yalnızca `js/data.js` içinde tanımlıdır; çeviri ve kategori tutarsızlığı oluşamaz |
| Torba modeli | Her söz bir kez gösterilir; `Math.random()` ile sonsuz döngüde tekrar riski yoktur |
| CSS değişkenleriyle tema | Tema geçişi yeniden hesaplama gerektirmez, tek sınıfla anında uygulanır |
| Satır içi SVG ikonlar | Ek ikon kütüphanesi indirilmez; toplam ikon maliyeti birkaç KB |
| Yazı tipleri `preconnect` ile | Google Fonts yalnızca bir kez bağlantı kurar; sistem yazı tipi yedeği tanımlıdır |
| Gizlilik | Koleksiyon ve tercihler hiçbir sunucuya gönderilmez; yalnızca tarayıcıda saklanır |

> **Not:** Uygulama tamamen çevrimdışı çalışabilir; yalnızca yazı tipleri için ağ isteği yapılır ve bu istek başarısız olursa sistem yazı tiplerine düşer.

---

## Doğrulama

Sürüm, headless Chromium (CDP) üzerinde uçtan uca test edilmiştir:

- **69 etkileşim kontrolü:** ilk çizim, dil değişimi, kategori filtreleri, tekrar koruması, kaydetme ve koleksiyon görünümü, kopyalama, paylaşma, tema kalıcılığı, klavye kısayolları, ilerleme/sıfırlama, derin bağlantı ve depolama zarfı.
- **Konsol:** hata veya uyarı yok.
- **Yeniden yükleme sonrası** koleksiyon, dil ve tema tercihi korunuyor; derin bağlantı doğru alıntıyı ve ilerlemeyi açıyor.
- **Ekran görüntüleri** 1600×1000 CSS pikselde, 1.25 cihaz piksel oranıyla (2000×1250) alınmıştır.
- **Bağlantılar:** README içindeki tüm göreli bağlantılar ve başlık çapaları yerel sunucuda 200 döndürüyor.

---

## Sürüm Geçmişi

| Sürüm | Tarih | Kapsam | Durum |
| --- | --- | --- | --- |
| **1.0.0** | 15 Aralık 2026 | Bağımlılıksız modüler sürüm: 30 alıntı, iki dil, kategori filtreleri, koleksiyon, tema, derin bağlantı, erişilebilirlik | Aktif |

**1.0.0 — 15 Aralık 2026**

- Uygulama, AI Studio'nun React/Vite iskeletinden bağımsız sıfır bağımlılıklı ES modüllerine taşındı.
- Alıntı verisi tek kaynakta toplandı: 30 söz, 4 kategori, her söz için İngilizce ve Türkçe metin/unvan.
- Tekrar etmeyen rastgele akış (torba + Fisher–Yates) ve geçmiş desteği eklendi.
- Kişisel koleksiyon, "yalnızca kaydedilenler" görünümü ve keşfetme ilerlemesi eklendi.
- Kopyalama (Clipboard API + yedek), Web Share API ve X paylaşım bağlantısı eklendi.
- Açık/karanlık tema ilk boyamadan önce uygulanıyor; dil ve tema tercihi saklanıyor.
- `localStorage` sürümlü zarf ile yazılıyor; bozuk kayıtlar normalize edilerek uygulama çökertilmiyor.
- Erişilebilirlik katmanı güçlendirildi: atlama bağlantısı, canlı duyurular, `aria-pressed`, `progressbar`, azaltılmış hareket ve baskı stili.
- Düzen 320 px'ten 1600 px'e kadar akışkan hâle getirildi; kart ve filtre çubuğu mobilde tek sütuna iniyor.
- **Bilinçli sınır:** Derin bağlantı kimliği (`#q=<id>`) uygulama sürümleri arasında kararlıdır; ancak bir alıntının metni değiştirilirse eski bağlantı yeni metni açar.

---

## Yol Haritası

- [ ] Günün sözü ve tarih bazlı arşiv görünümü
- [ ] Koleksiyonu JSON olarak dışa/içe aktarma
- [ ] Alıntı kartını PNG olarak indirme (Canvas)
- [ ] Tema için üçüncü seçenek: sistem tercihini izle
- [ ] PWA desteği ile tamamen çevrimdışı kurulum
- [ ] Üçüncü dil desteği (arayüz ve alıntı metinleri)

---

## Lisans

Bu proje **MIT Lisansı** ile lisanslanmıştır. Ayrıntılar için [`LICENSE`](LICENSE) dosyasına bakın.

**Geliştirici:** Enes Öztürk
**Program:** CodeAlpha — Sanal Uygulama Geliştirme Stajı (App Development Internship)
**Görev:** Task 2 — Random Quote Generator
