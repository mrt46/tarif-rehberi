# Rehberlerde kaynak ve tarih tazeliği envanteri

**Tarih:** 2026-12-31  
**Durum:** Muse editoryal doğrulaması bekliyor; yalnız belge, rehber içeriği değiştirilmedi.

## Kapsam ve sayım yöntemi

Main dalındaki beş rehber HTML'i statik olarak incelendi. Kaynak sayısı, sayfadaki benzersiz HTTPS URL sayısıdır (tekrar eden aynı link bir kez sayıldı). “Fiyat iddiası” sayısı, metindeki Euro tutarlarının tekrarları dahil eşleşme sayısıdır; tekil fiyat sayısı değildir. Tarih, sayfanın kendi kaynak kontrol tarihi veya kaynak PDF/listesi üzerindeki tarih olarak ayrıştırıldı.

## Özet matrisi

| Rehber | Son kaynak kontrolü | Benzersiz dış kaynak URL | Euro tutarı eşleşmesi | Tarihli fiyat kaynağı | Tazelik hükmü |
|---|---|---:|---:|---|---|
| DSL/VDSL/Glasfaser | 31.12.2026 | 7 | 15 (tekrarlar dahil) | Telekom 03.12.2026; 1&1 21.10.2026; O₂ 07.10.2026 | Fiyatlar tarihli ve resmi listeye bağlanmış; satın alma öncesi tekrar kontrol gerekir. |
| Elektrik faturası | 31.12.2026 | 6 | 0 | Tarife fiyatı yayımlanmıyor | Fiyat iddiası yok; resmi tüketici rehberi, Bundesnetzagentur ve EnWG §40/§40b kaynakları var. |
| Gaz faturası | 31.12.2026 | 5 | 0 | Tarife fiyatı yayımlanmıyor; metinde ayrıca 01.04.2025 tarihi geçiyor | Fiyat iddiası yok; 01.04.2025 tarihinin hangi kaynak/iddia bağlamında geçtiği Muse tarafından yeniden doğrulanmalı. |
| Mobil tarife | 31.12.2026 | 10 | 16 (tekrarlar dahil) | Telekom 01.01.2026; LIDL Connect PDF 27.07.2026 | Tarihli liste fiyatları var; 4 haftalık ücretlerin yıllıklaştırma varsayımı ve paket farkları açık tutulmalı. |
| Almanya→Türkiye transfer | 31.12.2026 | 5 | 4 (0 € ve 500 € örnekleri dahil) | Dinamik teklif sayfaları; sabit fiyat listesi iddiası yok | Teklif/kur canlı ve kullanıcıya göre değişir; sayfa bunları statik fiyat olarak sunmamalı. |

## Rehber bazında kaynak ve iddia kontrolü

### 1. DSL/VDSL/Glasfaser

**Kaynaklar (7 benzersiz):**
- Telekom resmi fiyat PDF'si: 03.12.2026.
- 1&1 resmi DSL/Glasfaser fiyat listesi: 21.10.2026'dan itibaren geçerli.
- O₂ Home resmi fiyat listesi: 07.10.2026.
- Bundesnetzagentur: sözleşme, internet hızı, Glasfaser tüketici bilgisi.
- Verbraucherzentrale: dijital dünya/tüketici rehberleri.

**Euro tutarları:** Telekom M 44,95 €, L 49,95 €, Glasfaser 150 47,95 €, 300 52,95 €; 1&1 DSL 50/100 44,99 €, DSL 250 49,99 €, bir defalık 49,95 € Bereitstellung; O₂ Home M 39,99 €, 49,99 € Anschluss ve FTTH için 599,99 € erschließung koşulu. Metin içinde aynı değerler tekrarlandığından toplam 15 Euro eşleşmesi vardır; 15 ayrı tarife değildir.

**Tazelik/riske açık noktalar:**
- 03.12.2026 / 21.10.2026 / 07.10.2026 listeleri 31.12.2026 kontrolüne göre 28–85 gün aralığında. Fiyatlar satın alma öncesi tekrar açılmalı; PDF sürümü değişmiş olabilir.
- O₂ FTTH 599,99 € tutarı genel bağlantı ücreti gibi okunmamalı; yalnız sayfada belirtilen erişim/inşaat koşuluna bağlı tek seferlik bedel olarak gösterilmeli.
- “Mbit/s” pazarlama adları adres garantisi değildir; rehber bu ayrımı yapıyor.
- Normal aylık ücret, promosyon ve bir defalık bedeller tabloda ayrı tutulmalı.

### 2. Elektrik faturası

**Kaynaklar (6 benzersiz):** Bundesnetzagentur fatura rehberi, fatura içeriği tablosu, fiyat/Abschlag sayfası; Verbraucherzentrale elektrik/gaz faturası rehberi; EnWG §40 ve §40b.

**Fiyat iddiası:** Euro cinsinden tarife teklifi veya güncel kWh fiyatı yayımlanmıyor. Metinde Arbeitspreis/Grundpreis birim açıklamaları (ct/kWh, €/ay, €/yıl) ve genel hesap formülü var.

**Tazelik/riske açık noktalar:**
- Kaynak kontrol tarihi 31.12.2026.
- Kaynakların mevzuat/rehber sayfaları değişebileceği için EnWG ve Bundesnetzagentur bağlantıları dönemsel açılmalı.
- Sayfa tarife fiyatı önermediğini ve sağlayıcıya göre fatura görünümünün değiştiğini korumalı.
- Genel formül bonus, sayaç ücreti ve fiyat dönemi gibi kalemleri otomatik kapsamaz; sayfada bu sınırlama belirtiliyor.

### 3. Gaz faturası

**Kaynaklar (5 benzersiz):** Bundesnetzagentur gaz fiyat bileşenleri/tarife sayfası ve fatura rehberi; EnWG §40/§40b; Verbraucherzentrale elektrik/gaz faturası kontrol rehberi.

**Fiyat iddiası:** Güncel gaz tarifesi fiyatı veya sağlayıcı karşılaştırma tutarı yayımlanmıyor. m³→kWh, Brennwert, Zustandszahl, Arbeitspreis/Grundpreis ve Abschlag açıklanıyor.

**Tazelik/riske açık noktalar:**
- Kaynak kontrol tarihi 31.12.2026.
- HTML'de 01.04.2025 tarihi de bulunuyor; bu tarih güncel fiyat kaynağı olarak sunulmuyor ancak iddianın tam bağlamı ve kaynağın güncelliği Muse tarafından açılarak doğrulanmalı.
- Gaz fiyatı posta kodu, şebeke bölgesi ve yıllık tüketim gibi koşullara bağlı; sayfa tek ülke fiyatı üretmiyor.
- Herhangi bir fiyat tablosu eklenecekse aynı gün geçerli resmi Preisblatt ve koşulları gerekir.

### 4. Mobil tarife

**Kaynaklar (10 benzersiz):** Telekom MagentaMobil Prepaid PDF (01.01.2026) ve resmi tarife sayfası; ALDI TALK paket sayfası; LIDL Connect tarife karşılaştırması ve fiyat PDF'si (27.07.2026); Bundesnetzagentur mobil iletişim/tüketici sayfaları.

**Euro tutarları:** Telekom 9,95 €, 14,95 €, 19,95 €; ALDI TALK 4,99 €, 9,99 €, 14,99 €; LIDL Connect 8,99 €, 13,99 € ve yıllıklaştırılmış örnek tutarlar 129,35 €, 194,35 €, 129,87 €, 116,87 €, 181,87 €. Toplam 16 eşleşme, tekrarları içerir.

**Tazelik/riske açık noktalar:**
- Telekom PDF tarihi 01.01.2026; LIDL PDF tarihi 27.07.2026. 31.12.2026 kontrolünde sırasıyla yaklaşık 364 ve 157 günlük kaynak yaşı. Telekom fiyat listesi en eski fiyat kaynağıdır; yeniden açılıp güncel sürüm kontrolü önceliklidir.
- 4 haftalık ücret yıllıklaştırılırken 52 hafta / 4 hafta = 13 yenileme kullanılıyor. Bu yöntem açıkça etiketlenmeli; 12 taksitli aylık ücret gibi sunulmamalı.
- ALDI satırı Daten-Paket; Telekom/LIDL paketleriyle ses/SMS ve hizmet kapsamı aynı olmayabilir. Sayfa ürün farkını zaten not ediyor; karşılaştırma tablosu bu uyarıyı korumalı.
- Başlangıç seti, promosyon, numara taşıma bonusu ve ek ücretler yıllık ücretle karıştırılmamalı.

### 5. Almanya'dan Türkiye'ye para gönderme

**Kaynaklar (5 benzersiz):** Remitly Germany→Turkey, Western Union Germany online transfer, Paragotr, BaFin ve ECB euro referans kuru. HTML'de bazı sağlayıcı linkleri iki yerde tekrarlandığı için 7 toplam link, 5 benzersiz URL vardır.

**Euro tutarları:** Metinde 0 € ve 500 € ifadeleri örnek/karşılaştırma açıklamasında geçer; sağlayıcının doğrulanmış güncel fiyatı değildir. Canlı teklif sayfalarının dinamik olduğu belirtilir.

**Tazelik/riske açık noktalar:**
- Kaynak kontrol tarihi 31.12.2026.
- Sağlayıcı sayfaları seçilen tutar, ödeme ve teslim yöntemiyle değişir. Teklif ücreti/kur/alıcı tutarı için aynı anda, aynı koşulda teklif alınmalıdır.
- ECB referans kuru işlem kuru veya tüketiciye sunulan teklif kuru değildir; metin bu ayrımı koruyor.
- 0 € kampanya/ilk transfer vaadi varsa koşul, müşteri statüsü, ödeme yöntemi, limit ve geçerlilik tarihi ayrıca doğrulanmadan genellenmemeli.
- Affiliate bağlantısı varsa görünür Werbung ve komisyon açıklaması zorunluluğu korunmalı.

## Düzeltme/yeniden doğrulama kuyruğu

1. **P0 tazelik kontrolü:** Mobil Telekom 01.01.2026 fiyat PDF'sinin güncel sürümünü doğrula; güncel değilse sayısal tabloyu yenile veya kaldır.
2. **P1 bağlam kontrolü:** Gaz rehberindeki 01.04.2025 tarihinin bağlı olduğu cümle ve kaynak tekrar kontrol edilsin.
3. **P1 fiyat kapsamı:** DSL O₂ 599,99 € FTTH erişim bedelinin koşullu tek seferlik ücret olduğu hem tabloda hem metinde açık kalsın.
4. **P1 yöntem:** Mobil 4 haftalık ücretlerin 13 dönemle yıllıklaştırıldığı açıklama görünür ve hesaplanabilir olsun.
5. **Sürekli kural:** Fiyatı olan her satırda kaynak URL, kaynak belgesi tarihi, sayfada son kontrol tarihi, normal/promosyon ayrımı ve bir defalık ücret alanı birlikte tutulmalı.
6. **Canlı teklif kuralı:** Para transferinde canlı teklif alınmadan sabit kur/ücret/teslim süresi iddiası yapılmamalı.

## Sınırlar

- Bu envanter URL ve metin varlığına dayalı statik kontroldür; her PDF'nin veya dinamik sağlayıcı teklif ekranının içeriği bu turda yeniden indirilip doğrulanmadı.
- Fiyatların 31.12.2026'da hâlâ geçerli olduğu iddia edilmez; kaynak tarihleri envanterlenmiştir.
- Rehber kodu/içeriği değiştirilmedi, yeni fiyat eklenmedi.


## Dosya:satır izleme listesi (main snapshot 31.12.2026)

| Dosya:satır | İddia / kaynak | Durum ve takip |
|---|---|---|
| rehberler/dsl-vdsl-glasfaser-almanya.html:10 | 16–50, 50–100, 100–250, 250+ Mbit/s kullanım eşikleri | Kaynakça genel Bundesnetzagentur hız sayfasını içeriyor; bu tam eşik aralıkları için doğrudan kaynak/ölçüm yok. Editoryal heuristik olduğu açıkça etiketlenmeli veya güvenilir kaynağa bağlanmalı. |
| rehberler/dsl-vdsl-glasfaser-almanya.html:14,16,18–19 | Telekom/1&1/O₂ aylık fiyatlar, kurulum ve 599,99 € koşullu FTTH bedeli; liste tarihleri | Resmi fiyat PDF'leri kaynak listesinde ve satır tarihleri tabloda var. 599,99 € koşullu tek seferlik bedel; kaynak PDF tekrar açılmalı. |
| rehberler/elektrik-faturasi-nasil-okunur.html:21,23,44–45 | Arbeitspreis/Grundpreis birimleri ve yıllık maliyet formülü; kaynak kontrol tarihi | Tarife fiyatı yok. Resmi Bundesnetzagentur/Verbraucherzentrale/EnWG kaynakları listelenmiş; iddia tarihli kaynak kontrolüne sahip. |
| rehberler/almanya-gaz-faturasi-rehberi.html:22,39–40 | Geçmiş ortalama gaz fiyatı uyarısı, kontrol tarihi ve kaynak listesi | 01.04.2025 tarihi kaynak satırında açıkça geçmiş ortalama olarak etiketlenmiş; 31.12.2026 güncel tüketici teklifi olmadığı aynı sayfada belirtiliyor. Eski fiyatı güncel fiyat gibi sunan iddia yok; bu ayrım korunmalı. |
| rehberler/almanya-mobil-tarife-rehberi.html:10,13–15 | Telekom/ALDI/LIDL fiyat ve yıllıklaştırılmış paket ücretleri | Tablo, kaynak listesi ve kontrol tarihi mevcut. Telekom PDF tarihi 01.01.2026 (364 gün); önce yeniden kontrol edilecek fiyat kaynağı. LIDL PDF 27.07.2026 (157 gün). 4 haftalık ücret 13 yenileme ile yıllıklaştırılıyor; açıklama korunmalı. |
| rehberler/almanyadan-turkiyeye-para-gonderme.html:4,10,22–23,34 | 0 € ve 500 € örnekleri; dinamik teklif sayfaları ve ECB referans kuru ayrımı | 0 €/500 € tutarları örnek açıklama; sağlayıcı teklifi değil. Kaynak kontrol tarihi ve dinamik teklif uyarısı var. ECB referans kurunun işlem kuru olmadığı belirtiliyor. |

### Kaynaksız veya yeniden kontrol gerektiren iddia listesi

1. **rehberler/dsl-vdsl-glasfaser-almanya.html:10** — hız kullanım eşikleri için doğrudan kaynak yok; “ilk eleme rehberi”/editoryal heuristik etiketi korunmalı veya kaynak eklenmeli.
2. **rehberler/dsl-vdsl-glasfaser-almanya.html:14,16,18** — fiyat listeleri tarihli, fakat dinamik/sonraki PDF sürümü değişebilir; yeni fiyat yayımlanmadan önce resmi PDF tekrar açılmalı.
3. **rehberler/almanya-mobil-tarife-rehberi.html:10,14** — Telekom 01.01.2026 fiyat PDF'si en eski kaynak; güncel PDF bulunup fiyatlar yeniden doğrulanmalı. Doğrulanamazsa fiyat satırları geçici olarak kaldırılmalı.
4. **rehberler/almanya-mobil-tarife-rehberi.html:10,14** — LIDL 27.07.2026 PDF'si de güncel sürüm kontrolü gerektirir; 4 haftalık 13 yenileme varsayımı açık kalmalı.
5. **rehberler/almanya-gaz-faturasi-rehberi.html:22,40** — 01.04.2025 tarihli ortalama geçmiş referans olarak açıkça işaretli; yeni güncel fiyat iddiası eklenmedikçe eski tarihli veri hatası sayılmaz.

Elektrik, gaz ve transfer rehberlerinde statik Euro fiyat teklifi bulunmadı; bu nedenle kaynaksız güncel fiyat iddiası tespit edilmedi. Sayfalarda kaynak kontrol tarihi mevcut. Bu, kaynakların 31.12.2026 tarihinde canlı olarak yeniden doğrulandığı anlamına gelmez.
