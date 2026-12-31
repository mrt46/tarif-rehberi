# Site Yapısı ve SEO Spec — Tarif Rehberi

**Tarih:** 31.12.2026  
**Durum:** Tasarım/uygulama öncesi spec; kullanıcı ve Muse onayı bekliyor.  
**Hedef:** Almanya'daki Türkçe konuşan tüketicilerin elektrik, internet ve para transferi konularını anlaması, maliyeti hesaplaması ve güvenilir resmi kaynağa ulaşması.

## 1. SEO yaklaşımı

SEO hedefi anahtar kelime sayfası çoğaltmak değil, gerçek kullanıcı sorularına özgün ve güncel yanıt vermektir. Google Search Central; faydalı, güvenilir, people-first içerik, açıklayıcı başlıklar/URL'ler, taranabilir iç bağlantılar ve güncel içerik önerir. Çok sayıda özgün değer katmayan AI sayfası üretmek scaled content abuse riskidir.

**Ana vaat:** “Almanya'daki sözleşme ve faturaları Türkçe anlayın; sonra karşılaştırın.”

## 2. Bilgi mimarisi

Üst gezinme: İnternet · Elektrik · Para Transferi · Hesaplayıcılar · Rehberler · Hakkımızda / Nasıl karşılaştırıyoruz.

Footer: Impressum, Datenschutz, çerez ayarları/izin yönetimi, Werbung & Affiliate açıklaması, editoryal ilke ve düzeltme/iletişim, kaynak politikası, hesaplayıcı metodolojisi.

### Kategori ağacı

| Ana kategori | Alt kategori | İçerik amacı |
|---|---|---|
| /internet/ | /internet/teknolojiler/ | DSL, VDSL, FTTC, FTTH, Kabel farkı |
| /internet/ | /internet/soezlesme/ | Laufzeit, Kündigung, Router, Umzug, Preisgarantie |
| /internet/ | /internet/hiz-secimi/ | Mbit/s, upload, ev kullanım profili |
| /strom/ | /strom/fatura/ | Stromrechnung, Zählerstand, Abschlag, Nachzahlung |
| /strom/ | /strom/tarife/ | Grundpreis, Arbeitspreis, bonus, Preisgarantie |
| /strom/ | /strom/tuketim/ | kWh ve cihaz tüketimi |
| /para-transferi/ | /para-transferi/almanya-turkiye/ | EUR → TRY, ücret, kur, alıcıya geçen |
| /para-transferi/ | /para-transferi/yontemler/ | Banka/SWIFT, fintech, nakit teslim |
| /hesaplayicilar/ | /hesaplayicilar/elektrik/ | Kullanıcı fiyatı ile elektrik maliyeti |
| /hesaplayicilar/ | /hesaplayicilar/dsl-hiz/ | Kullanım profiline göre hız ihtiyacı |
| /hesaplayicilar/ | /hesaplayicilar/para-transferi/ | Sağlayıcı ücret/kur girdisiyle alıcı tutarı |

## 3. URL kuralları

- Türkçe ASCII slug kullan: 'elektrik-faturasi-nasil-okunur', 'dsl-vdsl-glasfaser-almanya'.
- Kısa, açıklayıcı, küçük harf, kelimeler tireyle ayrılmış.
- Önerilen canonical biçim: https://[kullanıcı-onaylı-domain]/kategori/slug/ (domain henüz seçilmedi; placeholder gerçek URL değildir).
- URL içinde tarih, kampanya, fiyat veya değişken sağlayıcı kodu bulunmaz.
- İçerik güncellendiğinde URL sabit kalır.
- Slug değişirse tek bir 301 redirect; eski URL sitemap ve iç bağlantılardan çıkarılır.
- Query parametreli filtre/hesaplama sonuçları canonical ana sayfaya veya noindex politikasına göre yönetilir; her parametre kombinasyonu indexlenebilir URL üretmez.
- Dil Türkçe ise hreflang yalnız gerçek alternatif dil sayfaları olduğunda eklenir; Almanca çeviri varmış gibi hreflang üretilmez.

## 4. Başlangıç URL envanteri

| Sayfa | Önerilen URL | Tür | Ana arama niyeti |
|---|---|---|---|
| Ana sayfa | / | Hub | Almanya tarife/fatura rehberi |
| İnternet hub | /internet/ | Kategori | Almanya internet tarifeleri ve teknoloji |
| DSL rehberi | /internet/dsl-vdsl-glasfaser/ | Rehber | DSL, VDSL, Glasfaser farkı |
| İnternet sözleşmesi | /internet/soezlesme-kontrol-listesi/ | Rehber | DSL sözleşmesi, iptal ve maliyet |
| Elektrik hub | /strom/ | Kategori | Almanya elektrik faturası/tarifesi |
| Fatura rehberi | /strom/elektrik-faturasi-nasil-okunur/ | Rehber | Stromrechnung Türkçe |
| Tüketim rehberi | /strom/elektrik-tuketimi-kwh/ | Rehber | kWh, cihaz tüketimi |
| Para transferi hub | /para-transferi/ | Kategori | Almanya'dan Türkiye'ye para gönderme |
| EUR→TRY rehberi | /para-transferi/almanyadan-turkiyeye/ | Rehber | Transfer ücreti ve kur |
| Elektrik hesaplayıcı | /hesaplayicilar/elektrik/ | Araç | Elektrik faturası hesaplama |
| DSL hız aracı | /hesaplayicilar/dsl-hiz/ | Araç | Kaç Mbit yeterli |
| Transfer aracı | /hesaplayicilar/para-transferi/ | Araç | Alıcıya kaç TL ulaşır |
| Metodoloji | /nasil-karsilastiriyoruz/ | Güven | Sıralama, kaynak, komisyon |
| Editoryal ilke | /editorial/ | Güven | Kaynak ve güncelleme |
| Reklam açıklaması | /werbung/ | Güven | Affiliate/advertising |
| Impressum | /impressum/ | Yasal | Anbieterkennzeichnung |
| Datenschutz | /datenschutz/ | Yasal | Veri koruma |

## 5. İç bağlantı modeli

- Ana sayfa → üç kategori hub'ı ve üç hesaplayıcıya görünür giriş.
- Her kategori hub'ı → temel rehberler, ilgili hesaplayıcılar, resmi kaynaklar.
- Rehber → önceki/sonraki adım, ilgili hesaplayıcı, kategori hub'ı ve en az 2 bağlamsal ilgili içerik (gerçekten alakalıysa).
- Hesaplayıcı → formül/metodoloji, ilgili rehber ve veri kaynağı.
- Fiyat/karşılaştırma sayfası → sağlayıcının resmi fiyat listesi/teklif ve güncelleme tarihi.
- Metodoloji, Werbung, Impressum ve Datenschutz her sayfanın footer'ından erişilebilir.
- Anchor metni hedef sayfanın içeriğini açıkça tarif etmeli; “buraya tıkla” gibi belirsiz metinlerden kaçınılmalı.
- Yetim sayfa bırakılmamalı; her indexlenebilir sayfaya en az bir HTML bağlantısı bulunmalı.
- Otomatik “ilgili içerik” blokları yalnız gerçek konu ilişkisi varsa gösterilir.

### Örnek içerik grafiği
- /strom/ → /strom/elektrik-faturasi-nasil-okunur/ → /hesaplayicilar/elektrik/
- /internet/ → /internet/dsl-vdsl-glasfaser/ → /hesaplayicilar/dsl-hiz/
- /para-transferi/ → /para-transferi/almanyadan-turkiyeye/ → /hesaplayicilar/para-transferi/
- Üç kategori hub'ı ana sayfaya ve metodolojiye bağlanır.

## 6. Sayfa başlığı ve meta şablonu

- Title: [Konu] | Tarif Rehberi (yaklaşık 50–60 karakter hedefi; Google kesin uzunluk garantisi vermez).
- H1: kullanıcının sorusuna doğrudan yanıt veren tek ana başlık.
- Meta description: sayfanın gerçek içeriğini özetleyen özgün 140–160 karakter hedefi; snippet uzunluğu garanti edilmez.
- Her sayfada tek canonical URL.
- lang='tr'; Türkçe karakter ve UTF-8.
- OG title/description/image, paylaşım için; SEO sıralama garantisi değildir.
- Başlıkta yapay anahtar kelime tekrarından kaçın.
- Tarihli fiyat içeriğinde “Son kontrol: DD.MM.YYYY” görünür; tarihi title'a eklemek ancak içerik doğası gerektiriyorsa.

## 7. Teknik SEO gereksinimleri

### Tarama ve indeksleme
- robots.txt gerçek yayına alınan hostta doğru canonical domaini hedeflemeli; staging/test host indexlenmemeli.
- XML sitemap yalnız canonical, 200 OK, indexlenebilir URL'leri içermeli; 404, redirect, noindex ve parametreli kopyalar çıkarılmalı.
- Sitemap Search Console'a gönderilebilir; sitemap gönderimi indekslenme garantisi değildir.
- Canonical her indexlenebilir sayfada self-referencing olmalı; duplicate/parametre varyantı tek URL'ye birleştirilmeli.
- noindex meta/HTTP header yalnız gerçekten arama dışında tutulacak sayfalarda; robots.txt ile noindex'i gizlemeye çalışma.
- İç bağlantılar gerçek <a href> ve taranabilir olmalı.
- Ana içerik yalnız istemci JS'i çalıştıktan sonra ortaya çıkmamalı; SSR/static rendering tercih edilir, seçilecek teknoloji onaylı değil.
- 404 sayfası doğru HTTP 404 döndürür; özel 404 metniyle 200 dönülmez.
- HTTPS ve tek host/protokol standardı; HTTP/www varyantı 301 ile canonical hosta.
- Core Web Vitals ve mobil kullanılabilirlik ölçülür; laboratuvar ve saha metrikleri ayrı raporlanır.

### Structured data
- Makale sayfalarında Article veya BlogPosting: headline, author, datePublished, dateModified, image ve publisher yalnız gerçek veriyle.
- Breadcrumbs için BreadcrumbList.
- Site publisher için Organization/WebSite bilgileri yalnız gerçek tüzel kişi/marka bilgileri onaylandıktan sonra.
- Structured data görünür içerikle eşleşmeli; gizli/yanıltıcı alan yok.
- FAQPage veya HowTo eklemek tek başına özel arama görünümü garantilemez; Google'ın güncel görünüm/uygunluk belgeleri doğrulanmadan ekleme.
- Affiliate ürün/tekliflerini sahte Review/AggregateRating ile işaretleme.

## 8. Fiyat ve karşılaştırma sayfaları için özel SEO/veri politikası

- Her fiyat kaydında: sağlayıcı, tarife adı, teknoloji, hız, brüt aylık ücret, indirim dönemi, normal dönem fiyatı, tek seferlik ücret, router, minimum süre, fiyat garantisi, kaynak URL, kaynak belgesi tarihi, kontrol zamanı, geçerlilik ve not.
- Kaynak doğrulanmayan fiyat yayına girmez. Eski fiyatlar güncelmiş gibi gösterilmez.
- “En ucuz/en iyi” iddiası için aynı adres/ürün/süre/ödeme koşulları ve toplam maliyet gerekir; aksi halde iddia kullanılmaz.
- Affiliate bağlantısı gerçek ilişki varsa görünür “Werbung/Affiliate-Link” etiketi ve uygun rel='sponsored' (gerekirse nofollow) kullanır.
- Sıralama komisyon oranına göre değişmez; sıralama formülü açıkça yayımlanır.
- Fiyatı bitmiş veya doğrulanamayan teklif “geçerliliği doğrulanamadı” olarak kaldırılır; cache'den eski fiyatı gösterme.
- Programatik sayfalar ancak her sayfada özgün, adres/ürün/koşula özel anlamlı fayda varsa açılır. Şehir × sağlayıcı × hız kombinasyonlarından otomatik ince içerik üretilmez.

## 9. İçerik güveni ve YMYL sınırları

Elektrik sözleşmesi ve para transferi tüketici/finansal kararları etkileyebilir. Her sayfada:
- Yazar/editör veya sorumlu kuruluşun doğrulanabilir kimliği,
- kaynak listesi ve kontrol tarihi,
- güncelleme geçmişi,
- hesaplayıcı formülü ve varsayımları,
- reklam/affiliate ilişkisi,
- hata bildirimi/düzeltme yolu,
- kişisel tavsiye olmadığına dair gerekli kapsam notu.

Kullanıcıdan başlangıçta adres, sayaç numarası, müşteri numarası, IBAN veya fatura görseli talep edilmez.

## 10. Ölçüm ve Search Console

- Search Console doğrulaması domain/hosting kararı ve sahiplik kontrolünden sonra yapılır; domain satın alma yetkisi vermez.
- İndeks kapsamı, sitemap, sayfa deneyimi, sorgu, gösterim, tıklama, CTR ve ortalama konum izlenir.
- Analitik/çerez aracı seçimi, veri koruma ve izin gereksinimleri ayrı karar ve kullanıcı onayı gerektirir.
- Başlangıçta ölçüm için gereksiz kişisel veri toplanmaz.
- Her ay içerik güncelliği, kırık link, canonical, 404 ve eski fiyat kontrolü yapılır.

## 11. Yayın ve teknik kabul kriterleri

1. Her indexlenebilir sayfa tek bir 200 OK canonical URL'de açılır.
2. robots.txt ve sitemap canonical hostu gösterir; sitemap yalnız indexlenebilir canonical URL içerir.
3. Her içerik sayfası kategoriye ve en az bir ilgili içeriğe taranabilir HTML linki verir.
4. Her sayfada benzersiz title, meta description, H1 ve canonical bulunur.
5. Article/Breadcrumb structured data görünür içerikle eşleşir; doğrulama aracı hata vermez.
6. lang='tr', mobil viewport ve klavye erişimi kontrol edilir.
7. Ana içerik JavaScript kapalı/Google render kontrolünde erişilebilir olmalı.
8. Affiliate linkleri sponsored niteliği ve görünür reklam etiketi taşır.
9. Fiyat sayfası kaynağı, tarih, koşul ve toplam maliyet ayrımı olmadan yayınlanmaz.
10. Search Console/analitik bağlantısı yalnız domain ve gizlilik kararı onaylandıktan sonra kurulur.

## 12. Uygulama sırası

- P0: URL envanteri, kategori hub'ları, canonical/robots/sitemap, title/H1, temel iç bağlantı, yasal/footer linkleri.
- P1: Article/Breadcrumb structured data, kaynak/güncelleme blokları, metodoloji/affiliate disclosure.
- P2: hesaplayıcı sayfaları ve dinamik sonuç URL politikası, Search Console ölçümü.
- Her faz ayrı branch + PR; ana dala doğrudan yazılmaz. Domain/hosting, ücretli araç veya harcama için kullanıcı onayı gerekir.

## 13. Kaynaklar

- Google Search Central — SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Google Search Essentials: https://developers.google.com/search/docs/essentials
- Google Search Central — Spam Policies: https://developers.google.com/search/docs/essentials/spam-policies
- Google Search Central — Structured data: https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data

**Sınır:** Bu belge sıralama/organik trafik garantisi vermez. Google algoritması, indeksleme ve rich result görünümü üzerinde kontrolümüz yoktur.
