# Uluslararası Rakip Platformlar: Altyapı, İş Modeli ve Tasarım Sistemi

**Araştırma tarihi:** 31.12.2026  
**Kapsam:** ABD, Almanya, Avusturya, Birleşik Krallık, Avustralya, İsviçre ve seçilmiş Avrupa pazarları. Ürün karşılaştırma, editoryal satın alma rehberi, tarife/finans karşılaştırması ve affiliate commerce.

> **Kanıt sınırı:** Bu rapor kamuya açık şirket, metodoloji, publisher ve ürün sayfalarına dayalı masa başı araştırmadır. Rakiplerin özel backend kodu, veritabanı şeması, hosting sağlayıcısı, iç API'leri, A/B testleri veya dönüşüm oranları kamuya açık kaynakla doğrulanmadıkça bilinmiyor. “Şirketin açıkladığı”, “arayüz/işlevden gözlenen” ve “mimari çıkarım/öneri” birbirinden ayrılır. Kaynak kodu denetimi, Lighthouse ölçümü veya ekran görüntüsü bazlı piksel analizi yapılmış gibi sunulmaz.

## 1. Yönetici özeti

Uluslararası örneklerde beş farklı işletim modeli öne çıkıyor:

1. **Çok satıcılı ürün/fiyat karşılaştırması:** idealo, Geizhals, billiger.de. Ürün kimliği, EAN/GTIN, satıcı, fiyat, kargo, stok, fiyat geçmişi, filtre ve feed altyapısı kritik.
2. **Çok kategorili tarife/finans pazaryeri:** CHECK24, Verivox, durchblicker. Her dikeyin ayrı uygunluk soruları, hesaplama kuralları, sağlayıcı veri sözlüğü ve başvuru/lead akışı bulunur.
3. **Editoryal test ve satın alma rehberi:** Wirecutter, WIRED Reviews, RTINGS, Which?. Test protokolü, kanıt, uzman değerlendirmesi ve güncelleme kaydı marka değeridir.
4. **Editoryal finans/karşılaştırma hibriti:** NerdWallet, Finder, MoneySavingExpert. Rehber, hesaplayıcı, karşılaştırma tablosu ve yönlendirme aynı bilgi mimarisinde birleşir; ticari yerleşim ile editoryal puanlama ayrıştırılmalıdır.
5. **Commerce içerik altyapısı / publisher ağı:** idealo Publisher Solutions ve billiger.de Solutions gibi servisler ürün verisini, widget'ı, deeplink'i veya feed'i başka yayıncıların kullanımına açar.

**Öneri:** tarif-rehberi ilk günden CHECK24/idealo ölçeğinde bütün ülke ve kategorileri işletmeye çalışmamalı. Tek bir içerik/veri platformu kurup dikeyleri ve ülkeleri modüler eklemeli. İlk ticari odak Almanya'da Türkçe içerikle telekom, enerji, para transferi ve seçilmiş ev/elektronik rehberleri; sonraki aşama Avusturya ve İngilizce pazarlarda ürün rehberi/affiliate pilotları olmalı. Bu gelir garantisi değil; veri erişimi, yerelleştirme maliyeti, regülasyon ve içerik yükünü sınırlayan bir sıralama önerisidir.

## 2. Rakip haritası

### 2.1 Almanya

| Platform | Model / dikey | Güçlü taraf | Öğrenim |
|---|---|---|---|
| [idealo.de](https://www.idealo.de/) | Çok kategorili ürün ve fiyat karşılaştırma | Çok sayıda satıcı teklifini ürün altında toplama; fiyat, kargo, satıcı ve teklif kıyaslama | Ürün ile teklif/satıcıyı ayrı veri nesneleri yap; fiyatın kaynağını ve zamanını sakla |
| [CHECK24](https://www.check24.de/) | Enerji, telekom, sigorta, finans, seyahat, alışveriş | Çok sayıda dikey, filtre, değerlendirme ve başvuru akışları | Her dikey için ayrı form/uygunluk akışı ve metodoloji gerekir |
| [Verivox](https://www.verivox.de/) | Enerji, mobil, internet, kredi, sigorta | 1998'den beri pazar/fiyat araştırması ve tarife karşılaştırması | Dikey uzmanlığı ve veri güncelliği, kategori sayısından daha değerlidir |
| [Geizhals.de](https://geizhals.de/) | Elektronik ve geniş ürün kataloğu | Detaylı teknik filtreler ve özellik bazlı ürün ayrımı | Teknik ürünlerde kategoriye özgü nitelik sözlüğü kur |
| [billiger.de](https://www.billiger.de/) | Ürün fiyat karşılaştırma | Publisher çözümleri, standartlaştırılmış ürün/satıcı verisi, feed ve entegrasyon | Ölçek büyürse tek tek link yerine veri feed'i değerlendir |
| [Testberichte.de](https://www.testberichte.de/) | Test sonucu ve ürün rehberi | Farklı test kaynaklarını ürün keşfiyle birleştirme | Harici test skorlarının kaynağı ve ölçek dönüşümü açıklanmalı |
| [Verbraucherzentrale](https://www.verbraucherzentrale.de/) | Tüketici eğitimi | Tüketici hakları ve açıklayıcı içerik | Güvenilir eğitim katmanı ticari teklif sayfalarından ayrılmalı |

CHECK24'in resmi ürün listesi enerji, telekom, finans, seyahat, otomotiv, elektronik, ev, güzellik, mobilya ve bebek/oyuncak gibi dikeyleri içeriyor. Bu genişlik çok sayıda ayrı ürün akışı ve operasyonel uzmanlık gerektirir; birkaç kategori kartıyla aynı ölçek elde edilmez. Kaynaklar: [CHECK24 ürün listesi](https://www.check24.de/popup/produktuebersicht/) · [CHECK24 hakkında](https://www.check24.de/unternehmen/ueber-uns/).

### 2.2 Avusturya

| Platform | Model / dikey | Güçlü taraf | Öğrenim |
|---|---|---|---|
| [Geizhals.at](https://geizhals.at/) | Ürün/fiyat karşılaştırma | Aktif satıcı, ürün, teklif ve forum verilerini görünür kılan yoğun karşılaştırma | Ürün detay + satıcı teklifleri + fiyat geçmişi birlikte tasarlanmalı |
| [durchblicker.at](https://durchblicker.at/) | Enerji, internet/telefon, sigorta, kredi/konto | Online hesaplayıcılar, fiyat/performans kıyaslama ve komisyon modeli | Soru akışı ile sonuç tablosu birlikte tasarlanmalı |
| [Preisvergleich.at](https://www.preisvergleich.at/) | Ürün karşılaştırma | Avusturya yerel ürün fiyatı/teklif odağı | Ülke başına ayrı para birimi, teslimat, satıcı ve stok kuralları gerekir |
| [testit.de](https://www.testit.de/) | Test, video inceleme ve fiyat karşılaştırma | Stüdyo testleri ve editoryal raporları ürün karşılaştırmasıyla birleştirme | Video/özgün test içeriği salt SEO metninden ayrışır |

durchblicker kendi açıklamasında 29 online karşılaştırma hesaplayıcısı, 200'den fazla sağlayıcı ve sözleşme tamamlandığında sağlayıcı komisyonu modelinden söz ediyor. Bu sayılar şirketin kendi beyanıdır; bağımsız denetim sonucu değildir. [Şirket ve iş modeli](https://durchblicker.at/unternehmen).

### 2.3 ABD

| Platform | Model / dikey | Güçlü taraf | Öğrenim |
|---|---|---|---|
| [Wirecutter](https://www.nytimes.com/wirecutter/) | Ürün testleri ve satın alma rehberi | Test, araştırma ve editoryal kararların affiliate ticaretinden ayrılması | “En iyi ürün” iddiası için test kanıtı, tarih ve dezavantajlar gösterilmeli |
| [NerdWallet](https://www.nerdwallet.com/) | Finansal ürün karşılaştırma, rehber, hesaplayıcı | Ürün bazlı puan metodolojileri ve editoryal bağımsızlık | Finans için kategoriye özel puan rubriği ve yasal uyarılar gerekir |
| [Bankrate](https://www.bankrate.com/) | Kredi, banka, mortgage, sigorta | Hesaplayıcılar ve oran/ürün karşılaştırmaları | Finans dikeyi yüksek değerli ama YMYL ve güncelleme sorumluluğu yüksek |
| [Consumer Reports](https://www.consumerreports.org/) | Ürün testleri ve üyelik | Test ve bağımsız değerlendirme | Özgün test kapasitesi yoksa laboratuvar testi varmış gibi davranma |
| [RTINGS](https://www.rtings.com/) | TV, monitör, kulaklık, cihazlar | Tekrarlanabilir ölçüm metodolojisi ve teknik tablolar | Elektronikte ölçüm şemaları ve karşılaştırma araçları farklılaşma sağlar |
| [PCPartPicker](https://pcpartpicker.com/) | PC parça kataloğu ve uyumluluk | Bileşen seçimi, uyumluluk ve fiyatı aynı akışta ele alma | Ürün uyumluluğu kurallı veri/validasyon problemidir |
| [The Spruce](https://www.thespruce.com/) | Ev, bahçe, mutfak ve yaşam ürünleri | Satın alma rehberi, uzmanlık ve uygulamalı test | Kullanım senaryosu, bakım ve ömür maliyeti gibi niteliklere yer ver |

Wirecutter, tavsiye kararlarının editoryal test ve araştırma sürecinde verildiğini, ticari/affiliate ekibinin daha sonra devreye girdiğini açıklıyor. NerdWallet ürün kategorilerine özel puan metodolojileri ve editoryal kurallar yayımlıyor. Bu yaklaşım komisyonun sıralamaya gizlice karışmasını önleyen bir kurumsal tasarım örneğidir. [Wirecutter iş modeli](https://www.nytimes.com/wirecutter/reviews/how-wirecutter-makes-money/) · [NerdWallet metodolojisi](https://www.nerdwallet.com/methodology) · [NerdWallet editoryal kuralları](https://www.nerdwallet.com/l/nerdwallet-editorial-guidelines).

### 2.4 Birleşik Krallık, Avustralya ve diğer pazarlar

| Pazar | Platform | İncelenecek model |
|---|---|---|
| Birleşik Krallık | [MoneySavingExpert](https://www.moneysavingexpert.com/) | Tüketici gazeteciliği, tasarruf rehberleri, araçlar ve topluluk. Kendi açıklamasında editoryal ana sitede reklam/ücretli yerleşim almadığını belirtir. |
| Birleşik Krallık | [Which?](https://www.which.co.uk/) | Ürün testleri, üyelik ve affiliate linkleri; affiliate gelirinin test/puan kararını belirlemediği açıklanır. |
| Birleşik Krallık | [MoneySuperMarket](https://www.moneysupermarket.com/) | Finans, sigorta ve hanehalkı karşılaştırma hunileri. |
| Avustralya | [Finder](https://www.finder.com.au/) | Çok kategorili karşılaştırma, puanlar, ödüller, sponsorlu yerleşim ve affiliate açıklaması. Ticari yerleşim varsayılan tablo sırasını etkileyebilir; Finder Score ve editoryal puanlar bağımsız tutulur. |
| Avustralya | [Canstar Blue](https://www.canstarblue.com.au/) | Elektrik, gaz, güneş, internet, telefon ve ev aletleri; karşılaştırma tabloları ve puanlar. |
| İsviçre | [toppreise.ch](https://www.toppreise.ch/) | Ürün/satıcı fiyat karşılaştırma; ülke ve teslimat bağlamı. |
| Fransa / İtalya / İspanya | [FinalCheck](https://www.finalcheck.com/) ve [Global Comparison Network](https://www.globalcomparison.net/en/homepage-en/) | Ev, bahçe, elektronik ve leisure kategorilerinde uluslararası editoryal ürün karşılaştırma. |
| Çok ülke | [idealo ülke platformları](https://www.idealo.de/unternehmen) | Almanya, Avusturya, Fransa, İtalya, İspanya ve Birleşik Krallık yerel platformları. |

MoneySavingExpert'in finansman açıklaması tüm karşılaştırma sitelerinin aynı affiliate modelini kullanmadığını gösterir. Finder sponsorlu sıralama ile editoryal puanı açıkça ayırır. [MSE hakkında](https://www.moneysavingexpert.com/site/about-the-site/) · [Finder iş modeli](https://www.finder.com.au/about-us) · [Canstar Blue](https://www.canstarblue.com.au/about-us/) · [Which? affiliate açıklaması](https://www.which.co.uk/help/which-affiliate-activity-aPA408A93lxh).

## 3. Dikey / ürün çeşitliliği matrisi

| Dikey | Örnek alt kategoriler | Kullanıcı niyeti | Veri tipi / karşılaştırma birimi | Gelir modeli olasılığı | Operasyonel risk |
|---|---|---|---|---|---|
| Telekom | DSL, VDSL, Glasfaser, mobil, SIM-only, router | Yüksek | adres/teknoloji, hız, fiyat, süre, kurulum | CPL / sözleşme komisyonu | Adres uygunluğu ve fiyat değişimi |
| Enerji | elektrik, gaz, ısı pompası tarifesi, güneş, dinamik tarife | Yüksek | tüketim, posta kodu, Arbeitspreis, Grundpreis | CPL / sözleşme | Bölgesel fiyat, vergi ve hukuk |
| Para transferi | banka transferi, remittance, döviz, ödeme uygulamaları | Yüksek | tutar, ücret, kur, alıcı net tutarı, teslimat | CPL / CPA | Kur zamanı, ülke koridoru, regülasyon |
| Finans | hesap, kart, tasarruf, kredi, mortgage, leasing | Yüksek | faiz, ücret, şartlar, uygunluk, vade | CPL / CPA | YMYL, lisans ve kişisel durum |
| Sigorta | araç, ev, sorumluluk, seyahat, evcil hayvan | Yüksek | teminat, muafiyet, istisna, prim | CPL / poliçe komisyonu | Lisans ve tavsiye sınırı |
| Elektronik | telefon, laptop, TV, monitör, kulaklık, kamera, akıllı ev | Orta-yüksek | GTIN/EAN, model, teknik özellik, fiyat, stok | CPS / CPC / feed | Model varyantı ve ürün eşleştirme |
| Ev & mutfak | küçük ev aletleri, beyaz eşya, pişirme, kahve, mobilya | Orta-yüksek | model, kapasite, ölçü, enerji, garanti | CPS | Test/özellik doğruluğu |
| Çocuk & bebek | oto koltuğu, bebek arabası, oyuncak, monitör, güvenlik | Yüksek ama hassas | standart, yaş/kilo aralığı, güvenlik sertifikası | CPS | Ürün güvenliği ve yaş standardı |
| Bahçe & atölye | alet, sulama, çim biçme, 3D yazıcı, kaynak, el aleti | Orta-yüksek | güç, ölçü, uyumluluk, sarf malzemesi | CPS | Güvenlik ve uyumluluk |
| Otomotiv | lastik, parça, aksesuar, şarj, bakım | Yüksek | araç uyumluluğu, ebat, üretici kodu | CPS / lead | Uyumluluk ve güvenlik |
| Yazılım & SaaS | VPN, bulut, muhasebe, hosting, AI, antivirüs | Orta-yüksek | plan, koltuk, limit, lisans, yenileme ücreti | CPA / recurring | Plan değişikliği, gizlilik |
| Seyahat | uçuş, otel, araç kiralama, aile tatili, eSIM | Yüksek | tarih, lokasyon, kişi, iptal ve bagaj | CPA / lead | Dinamik stok/fiyat |
| Evcil hayvan | mama, bakım, GPS, sigorta, aksesuar | Orta | tür/yaş/boyut, içerik, uyumluluk | CPS / recurring | Sağlık iddiaları |
| Spor & outdoor | ayakkabı, bisiklet, fitness, kamp | Orta | beden, ölçü, ağırlık, dayanıklılık | CPS | Beden ve performans iddiaları |
| Güzellik & bakım | saç, cilt, kişisel bakım cihazları | Orta | içerik, uyum, cihaz özellikleri | CPS | Sağlık/kozmetik iddiaları |
| Temizlik & güvenlik | robot süpürge, filtre, kamera, alarm, sensör | Orta-yüksek | test, sarf maliyeti, gizlilik, uyumluluk | CPS / CPA | Siber güvenlik ve mahremiyet |
| Aydınlatma & mobilya | LED, akıllı ampul, masa, sandalye, yatak | Orta | ölçü, enerji, ergonomi, montaj | CPS | Ölçü/kurulum ve sağlık iddiaları |
| Eğitim & hobi | online kurs, dil, yaratıcı araç, enstrüman | Orta | müfredat, seviye, fiyat, iptal | CPA / recurring | Kalite ve vaat kontrolü |

**Öncelik ilkesi:** Önce kullanıcı problemi ve satın alma niyeti net olan dikeyler; sonra güvenilir veri kaynağı ve ticari partner bulunabilenler. Yalnız komisyon oranı yüksek diye alan açılmamalı. Her dikey için veri kaynağı + kullanıcı ihtiyacı + içerik uzmanlığı + gelir mekanizması + yasal kontrol beşlisi doğrulanmalı.

## 4. Gelir modelleri ve partner altyapısı

- **CPS (satış başına):** Kullanıcı satın alma yaparsa komisyon. Ürün affiliate ve bazı seyahat alanlarında yaygın.
- **CPL (lead başına):** Form/başvuru/teklif talebi başına ödeme. Telekom, enerji, sigorta ve finans karşılaştırmalarında görülebilir.
- **CPA / kayıt / hesap açılışı:** Belirli aksiyon tamamlanınca ödeme.
- **CPC / yönlendirme:** Tıklama veya nitelikli trafik için ödeme. idealo Publisher açıklamasında bazı akışlarda satıcıya yönlendirme için satış gerçekleşmesi şart olmayan ücretlendirme anlatılır.
- **Recurring:** Abonelik devam ettikçe tekrar eden komisyon; SaaS ve bazı abonelik ürünlerinde mümkün.
- **Sponsorlu yerleşim / reklam:** Açık etiket, editoryal puandan ayrım ve sıralama açıklaması gerekir.
- **Veri/widget/white-label:** Ürün feed'i, API, karşılaştırma widget'ı veya özel entegrasyon.

### Publisher ve affiliate erişim örnekleri

- [idealo Publisher Solutions](https://solutions.idealo.com/de/publishers): deeplink, hazır widget, data feed ve özel API entegrasyonu sunuyor. Sayfasında yaklaşık 50.000 satıcı ve 1,7 milyar teklif ölçeği beyan ediliyor; bunlar şirketin pazarlama beyanlarıdır, tarif-rehberi'nin erişebileceği garanti hacim değildir.
- [billiger.de Solutions](https://www.solutions.billiger.de/en/partner-program/): 2.000'den fazla mağazadan 100 milyondan fazla ürün verisi sunduğunu belirtiyor; publisher'ın kendi fiyat karşılaştırmasını veya editoryal ürün sayfasını veriyle zenginleştirmesine odaklanıyor.
- [Awin](https://www.awin.com/), [CJ](https://www.cj.com/), [impact.com](https://impact.com/), [TradeTracker](https://www.tradetracker.com/), [Adcell](https://www.adcell.de/), [Amazon PartnerNet](https://partnernet.amazon.de/): ülke, kategori, yayıncı onayı, komisyon ve çerez şartları ayrıca kontrol edilmesi gereken ağ/partner örnekleri.

Bir programın varlığı tarif-rehberi'nin kabul edileceği veya belirli komisyon alacağı anlamına gelmez. Komisyon oranı, cookie süresi, attribution modeli ve ürün kapsamı için partner paneli/sözleşmesi esas alınır. Bu araştırmada affiliate hesabı açılmadı veya başvuru yapılmadı.

## 5. Rakiplerden çıkarılan altyapı mimarisi

Bu bölüm rakiplerin özel kodunu bildiğimiz iddiası değildir. Kamuya açık ürün işlevlerinden hareketle tarif-rehberi için önerilen referans mimaridir.

### 5.1 Katmanlar

1. **Editorial CMS / içerik:** Rehber, inceleme, kategori sayfası, metodoloji, yazar/uzman profili, kaynak ve güncelleme kaydı. Taslak → kaynak kontrolü → uzman/editör onayı → yayın → güncelleme akışı. İçerik, fiyat ve ürün verisine gömülmemeli; ilişkili kayıt kimliğiyle bağlanmalı.
2. **Country & market configuration:** ülke, locale, para birimi, saat dilimi, hukuk profili, teslimat alanı ve sağlayıcı pazarı. Almanya ve Avusturya aynı dilde olsa da enerji, telekom, vergi, transfer, teslimat ve sağlayıcı kataloğu farklıdır.
3. **Vertical schema registry:** kategoriye özgü özellik sözlüğü. Laptop için CPU/RAM/SSD/ekran; çocuk koltuğu için standart ve yaş-kilo aralığı; tarife için hız/taahhüt/kurulum; enerji için tüketim/Grundpreis/Arbeitspreis. Ortak çekirdek alanlar + dikey alanları; birimler normalize edilmeli, orijinal kaynak değeri korunmalı.
4. **Product / provider / offer data:** Ürün/model, sağlayıcı/satıcı ve teklif ayrı nesneler olmalı. Teklif fiyatı, para birimi, kargo/ek ücret, stok/uygunluk, kaynak URL, gözlem zamanı ve son geçerlilik zamanı tutmalı.
5. **Ingestion / data connectors:** Resmi API, onaylı affiliate feed, satıcı CSV/XML, partner widget, elle doğrulanmış editoryal veri. Her bağlayıcıda lisans/ToS, rate limit, güncelleme sıklığı, alan eşlemesi ve hata logu olmalı. Scraping varsayılan yöntem olmamalı; izin ve kullanım şartları incelenmeden yapılmamalı.
6. **Normalization & entity resolution:** GTIN/EAN, marka/model ile ürün eşleştirme; farklı renk/kapasite/ülke varyantlarını ayırma; yenilenmiş/ikinci el/ithalat varyantlarını karıştırmama. Çakışan veri manuel inceleme kuyruğuna gidebilmeli.
7. **Comparison & calculation engine:** Dikey başına versiyonlanmış hesaplayıcı/puanlama. Toplam maliyet ürün + kargo + zorunlu ücretler + dönemsel ücretler. Tarife promosyon dönemi, normal fiyat, süre, kurulum ve iptal koşulu ayrı. Komisyon organik sıralama puanına girmemeli.
8. **Search / filter / SEO:** Faceted search; ürün ve teklif alanları ayrılmalı. Her filtre kombinasyonu indekslenmemeli; canonical/noindex ve crawl budget yönetilmeli. Structured data yalnız sayfada gerçekten görünen ve güncel veriye göre üretilmeli.
9. **Affiliate click & analytics:** click_id, kampanya, ülke, partner, ürün/offer kimliği ve zaman damgası. Kişisel veri minimizasyonu; consent gerektiren tracking ayrı yönetilmeli. Partner raporu ile click verisi uzlaştırılabilmeli.
10. **Quality, trust & audit:** Kaynak tarihi, son kontrol tarihi, veri tazeliği, düzeltme geçmişi, affiliate açıklaması ve metodoloji. Süresi geçen teklifler otomatik gizlenmeli/uyarı almalı; değişiklikler audit kaydına yazılmalı.

### 5.2 Önerilen mantıksal veri modeli

- Market: ülke kodu, locale, para birimi, saat dilimi, hukuk profili.
- Category: üst kategori, slug, dikey şema sürümü.
- Product: marka, model, GTIN, kategori, özellikler, varyant ilişkisi.
- Provider/Merchant: pazar, sağlayıcı türü, isim, web sitesi, durum.
- Offer: ürün/sağlayıcı, pazar, fiyat, para birimi, kargo, ücretler, stok, kaynak, gözlem zamanı, son geçerlilik.
- Source: kaynak türü, URL, lisans notu, güven seviyesi, kontrol tarihi.
- AffiliateProgram: ağ, reklamveren, pazar, komisyon türü, şartlar URL'si, onay durumu.
- OutboundLink: teklif, partner, hedef URL, tracking şablonu, açıklama türü.
- Methodology: dikey, sürüm, kriterler, geçerlilik başlangıcı.
- Review: ürün, yazar, test tarihi, protokol sürümü, sonuç, sınırlamalar.
- Content / ContentSource: içerik, locale, pazar, kategori, durum, kaynak ve iddia ilişkisi.
- AuditEvent: varlık, işlem, aktör, zaman ve değişiklik farkı.

Bu şema ilk sürüm için kavramsal öneridir; mevcut repo teknoloji yığınına veya veritabanına uygulanmış değildir.

## 6. Tasarım sistemleri: ortak kalıplar

Karşılaştırma ekranı, editoryal rehber ve hesaplayıcı aynı görsel ailede olabilir ama aynı bileşen davranışına zorlanmamalı.

### 6.1 Sayfa şablonları

1. **Kategori landing:** kullanıcı problemi, alt kategori, popüler rehber, filtre başlangıcı, kaynak/güncellik.
2. **Satın alma rehberi:** karar özeti, kim için uygun/değil, metodoloji, test/araştırma, artı-eksi, ürün tablosu, kaynak.
3. **Ürün detay:** model kimliği, varyant, teknik özellik, fiyat geçmişi, satıcı teklifleri, uyumluluk ve alternatifler.
4. **Tarife karşılaştırma:** adım adım soru, varsayımlar, sonuç özeti, toplam maliyet, normal/promosyon fiyat, sözleşme süresi, kaynak.
5. **Hesaplayıcı:** açıklanan formül, girdi sınırları, örnek, sonuç ve belirsizlik.
6. **Metodoloji/güven:** puanlama kriterleri, sponsorlu içerik politikası, editoryal sorumluluk, düzeltme kaydı.
7. **Ülke sayfası:** yerel para birimi, mevzuat uyarısı, sağlayıcı kataloğu, ülkeye özgü içerik ve partnerler.

### 6.2 Tasarım tokenları

Mevcut tarif-rehberi tasarım sistemi korunmalı; bu araştırma yeni bir görsel dil dayatmıyor. Genişleme için token sistemi şu kapsamda belgelenmeli:

- Renk: surface, raised surface, ink, muted, border, primary, success, warning, danger ve sponsored.
- Tipografi: sayfa başlığı, bölüm başlığı, gövde, yardımcı metin; fiyat/ölçüm için tabular numerals.
- Spacing: tutarlı 4/8 tabanlı ölçek; içerik genişliği ve grid kırılımları.
- Radius/elevation: kart, tablo, modal, dropdown için sınırlı set.
- Focus/keyboard: görünür focus, skip link, semantik başlık sırası, klavye ile tablo/filtre.
- Responsive: mobilde kart görünümü; masaüstünde karşılaştırma tablosu; kritik fiyat/uyarı mobilde kaybolmamalı.
- Motion: anlamlı durum geçişleri ve prefers-reduced-motion desteği.

### 6.3 Bileşen kataloğu

| Bileşen | Gereken davranış | Kabul kriteri |
|---|---|---|
| Product card | ürün görseli, model, özet özellik, güncel fiyat, teklif sayısı | varyant karışmaz; alt metin var |
| Offer row | satıcı, toplam fiyat, kargo/ücret, stok, kaynak zamanı, CTA | fiyat tarihi ve reklam durumu görünür |
| Comparison table | sütun sıralama, filtre, mobil yatay kaydırma/kart dönüşümü | klavye erişimi, boş durum, sıralama açıklaması |
| Filter drawer | kategoriye özel filtreler, aktif filtre sayısı, sıfırla | mobilde kapanış/odak yönetimi |
| Price history | dönem, para birimi, veri kaynağı, eksik veri notu | uydurma/interpole fiyat yok |
| Methodology panel | kriter, ağırlık, sürüm, güncelleme | “neden bu sıralama?” sorusunu cevaplar |
| Sponsored label | reklam/sponsor/affiliate ayrımı | ücretli konum organik sonuçtan ayrılır |
| Source badge | kurum/partner, son kontrol tarihi | kaynak linki ve güncellik görünür |
| Calculator result | girdiler, varsayımlar, formül, sonuç | aynı girdide deterministik sonuç |
| Empty/error state | veri yok, teklif süresi doldu, servis hatası | sahte sonuç göstermez |
| Country switch | ülke ve para birimi | kullanıcı farkında olmadan pazar değiştirmez |

### 6.4 Güven ve ticari yerleşim

- Affiliate açıklaması yalnız footer'a gömülmemeli; ticari linklerin bulunduğu içerik/tabloda bağlama uygun açıklama olmalı.
- Sponsored/Werbung/Anzeige yerleşimleri organik sıralama ile aynı etiket altında saklanmamalı.
- Sponsorlu ürün, editoryal puanı veya test sonucunu satın alamamalı.
- “En ucuz”, “en iyi puan”, “önerilen” farklı amaçları ayrı seçenekler olarak göstermeli.
- Veri eksikse “tüm pazar” veya “en ucuz” iddiası kullanılmamalı.
- Dahil edilen sağlayıcılar, hariç tutulanlar ve son doğrulama tarihi açıklanmalı.

## 7. Ülke genişleme stratejisi

| Sıra | Pazar | Neden | Başlamadan önce gerekli |
|---|---|---|---|
| 1 | Almanya | Mevcut Türkçe hedef kitle ve içerik | partner kabulü, yerel kaynak, yasal metin, kategori verisi |
| 2 | Avusturya | Almanca içerik/ürün kategorilerinin bir kısmı yeniden kullanılabilir | AT sağlayıcıları, AT fiyat/teslimat, ayrı hukuk profili |
| 3 | Birleşik Krallık | MSE/Which/Finder gibi güçlü örnekler | İngilizce editoryal kalite, UK partnerleri ve yerel regülasyon |
| 4 | ABD | Büyük ürün/affiliate pazarı ve test/review örnekleri | kategori/eyalet kapsamı, retailer programı, vergi/teslimat ve rekabet |
| 5 | İsviçre | DACH yakınlığı; ayrı para birimi ve pazar | CHF, teslimat, yerel satıcı ve hukuk |
| 6 | Fransa/İtalya/İspanya | Çok ülke karşılaştırma örnekleri mevcut | yerel içerik, partner ve tüketici/gizlilik uyarlaması |

Almanca içeriği yalnızca kelime değiştirerek Avusturya/İsviçre'ye kopyalamak doğru değildir. Yerel sağlayıcı, para birimi, sözleşme, hukuk, teslimat ve terim farkları için ülke editoryal kontrolü gerekir.

## 8. tarif-rehberi için aşamalı uygulama

### Faz 0 — Araştırma ve karar
- Rakip envanteri ve kaynakları koru.
- Mevcut tasarım sistemi, SEO ve karşılaştırma tablosu spec'leriyle çelişki kontrolü yap.
- Dikey bazlı veri kaynağı/affiliate uygunluğu matrisi oluştur.
- Ücretli servis, domain, hosting, hesap veya partner başvurusu yapma.

### Faz 1 — Almanya'daki çekirdeği güçlendir
- İnternet, elektrik/gaz, para transferi rehberlerinde kaynak ve tarih disiplinini sürdür.
- Rehber → hesaplayıcı → karşılaştırma → resmi sağlayıcı sayfası iç bağlantı akışını ölçülebilir yap.
- Ev/elektronik için 1-2 satın alma rehberi pilotu; canlı feed yoksa fiyat listesi yerine kaynaklı editoryal rehber.
- Ürün/offer ayrımı ve ülke alanları için veri sözlüğü oluştur.

### Faz 2 — Ürün karşılaştırma pilotu
- Bir kategori seç (ör. laptop veya robot süpürge); özellik sözlüğü, varyant kuralları, fiyat/kargo alanları ve kaynak zamanı.
- Önce resmi affiliate API veya veri feed'i imkânını doğrula.
- 20-50 örnek ürünle test; gerçek ticari feed yoksa demo verisini açıkça etiketle ve indeksleme yapma.
- Filtre, sıralama, reklam ayrımı ve mobil davranışı doğrula.

### Faz 3 — Avusturya yerelleştirmesi
- Ülke konfigürasyonu, AT sağlayıcıları ve partner kabulü.
- Dikey bazlı AT kaynak ve mevzuat kontrolü.
- Ayrı canonical/locale ve ülke sayfaları.

### Faz 4 — İngilizce pazar pilotu
- UK veya US'te tek bir dikey seç.
- İçerik kalitesi ve veri erişimi kanıtlanmadan çok kategori açma.
- Affiliate şartları, cookie/consent ve reklam açıklamalarını yerel hukukla kontrol et.

## 9. Teknik ve editoryal kabul kriterleri

Bir dikey yayına alınmadan önce:

- [ ] Hedef ülke ve kullanıcı problemi net.
- [ ] Birincil/resmi veri kaynağı veya sözleşmeli feed mevcut.
- [ ] Kaynak kullanım hakkı ve güncelleme sıklığı belgeli.
- [ ] Ürün/teklif/sağlayıcı ayrımı doğru.
- [ ] Fiyat, para birimi, kargo, ek ücret ve tarih birlikte gösteriliyor.
- [ ] Süresi geçmiş teklif gizleniyor veya eski veri etiketi alıyor.
- [ ] Sıralama kriteri yayınlanmış; komisyon organik puanı etkilemiyor.
- [ ] Sponsorlu yerleşim görünür biçimde etiketli.
- [ ] Affiliate açıklaması, Impressum, Datenschutz ve consent kontrolü tamam.
- [ ] Mobil/masaüstü, klavye ve ekran okuyucu testleri yapıldı.
- [ ] Structured data sayfada görünen veriyle uyumlu.
- [ ] Ülke/locale/currency doğru; yanlış pazardan veri sızmıyor.
- [ ] Boş veri durumunda sahte fiyat/teklif gösterilmiyor.
- [ ] Testler ve CI yeşil; Muse görsel/teknik incelemesi tamam.

## 10. Açık riskler

1. **Rakip teknoloji yığını:** Özel backend/framework/hosting bilgisi doğrulanmadı. İleride kamuya açık teknik sinyaller (HTML/CSS/JS, response headers, public job postings, docs) incelenebilir; kesin olmayan tespitler olasılık olarak etiketlenmeli.
2. **Affiliate kabulü:** Her ağın yayıncı kabulü, ülke, trafik ve içerik kalite şartları ayrı.
3. **Regülasyon:** Finans ve sigorta tavsiyesi, kredi aracılığı, enerji/telekom yönlendirmesi ve kişisel veri için ülkeye özgü hukuk kontrolü gerekir.
4. **Veri lisansı:** Ürün görseli, fiyat, yorum, teknik özellik ve test skorlarının yeniden kullanım hakkı ayrı değerlendirilir.
5. **SEO ölçeği:** Binlerce otomatik kategori/filtre URL'si üretmek indeks kalitesini düşürebilir; programmatic SEO ancak benzersiz ve faydalı sayfa değeri varsa.
6. **Güncellik maliyeti:** Ürün fiyatı ve tarife şartı hızla değişebilir. İnsan denetimi ve otomatik veri yenileme maliyeti hesaba katılmalı.
7. **Özgünlük:** Rakiplerin tasarımını, metnini, görselini veya veri tabanını kopyalamak yerine işlevsel kalıplar ve bağımsız tasarım sistemi kullanılmalı.

## 11. Kaynakça

### Almanya ve Avusturya
- idealo şirket, pazar ve iş modeli: https://www.idealo.de/unternehmen
- idealo Publisher Solutions: https://solutions.idealo.com/de/publishers
- CHECK24 şirket ve iş modeli: https://www.check24.de/unternehmen/ueber-uns/
- CHECK24 ürün kategorileri: https://www.check24.de/popup/produktuebersicht/
- Verivox şirket ve kapsam: https://www.verivox.de/company/ueber-uns/
- Geizhals şirket: https://unternehmen.geizhals.at/
- Geizhals Avusturya: https://geizhals.at/
- durchblicker şirket ve iş modeli: https://durchblicker.at/unternehmen
- Preisvergleich Europe / testit: https://www.pveu.com/en/about-us
- billiger.de publisher çözümleri: https://www.solutions.billiger.de/en/partner-program/

### ABD ve Birleşik Krallık
- Wirecutter ticari model açıklaması: https://www.nytimes.com/wirecutter/reviews/how-wirecutter-makes-money/
- Wirecutter ürün önerileri: https://thenewyorktimeshelpcenter.helpjuice.com/21870729656596-Wirecutter-Product-Recommendations
- WIRED affiliate politikası: https://www.wired.com/about/affiliate-link-policy/
- NerdWallet metodolojisi: https://www.nerdwallet.com/methodology
- NerdWallet editoryal ilkeleri: https://www.nerdwallet.com/l/nerdwallet-editorial-guidelines
- MoneySavingExpert hakkında: https://www.moneysavingexpert.com/site/about-the-site/
- Which? affiliate açıklaması: https://www.which.co.uk/help/which-affiliate-activity-aPA408A93lxh

### Avustralya ve uluslararası
- Finder Australia hakkında/gelir modeli: https://www.finder.com.au/about-us
- Finder UK finansman: https://www.finder.com/uk/how-we-fund-this-site
- Canstar Blue: https://www.canstarblue.com.au/about-us/
- Global Comparison Network / FinalCheck: https://www.globalcomparison.net/en/homepage-en/
- Shopify affiliate site örnekleri (ikincil keşif kaynağı): https://www.shopify.com/blog/affiliate-websites

Şirketlerin kendi iş modeli, pazar kapsamı, hacim ve metodoloji beyanları şirket açıklaması olarak aktarılmıştır; bağımsız finansal/teknik denetim değildir. İkincil liste sayfaları yalnızca yeni rakip keşfetmek için kullanılmıştır.

---
**Sonuç:** tarif-rehberi için doğru uzun vadeli hedef “her şeyi karşılaştıran tek dev portal” değil; ülke ve dikey bazında genişleyebilen, kaynak/teklif verisini izlenebilir tutan, editoryal kararları komisyonlardan ayıran modüler bir içerik + karşılaştırma platformudur.
