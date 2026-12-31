# Tarif Rehberi — tarife karşılaştırma tablosu bileşeni spec'i

Tarih: 31.12.2026  
Durum: **Bileşen spec'i; kod PR'ı ayrı.**

## 1. Amaç

İnternet, elektrik ve para transferi tekliflerini şeffaf, kaynaklı ve kullanıcı tarafından kontrol edilebilir biçimde yan yana göstermek. Bileşen, reklam alanı veya otomatik “en iyi sağlayıcı” iddiası değildir.

## 2. Veri sözleşmesi

Her teklif kaydı:
- `id`, `category`: internet / electricity / transfer.
- `provider_name`, `tariff_name`, `technology` (varsa).
- `download_mbps`, `upload_mbps` (internet için).
- `monthly_price_phases[]`: başlangıç/bitiş ayı, aylık brüt ücret, kampanya koşulu.
- `one_time_fees[]`: bağlantı, kurulum, gönderim ve diğer tek seferlik bedeller.
- `router_cost_monthly`, `router_one_time`, `router_included`.
- `minimum_contract_months`, `post_minimum_cancellation`.
- `availability_scope`: adres kontrolü gerekli mi, bölgesel sınırlama.
- `bonus_amount`, `bonus_conditions`, `bonus_credit_month` (varsa; toplam maliyete otomatik dahil edilmesi yalnız koşullar doğrulanırsa).
- `source_url`, `source_document_date`, `checked_at`, `valid_until`.
- `advertising_relationship`: none / affiliate / sponsored.
- `editorial_note`, `data_status`: verified / stale / unavailable / incomplete.

Fiyat alanları brüt tüketici fiyatıdır. Eksik/uyumsuz fiyat alanı sıfır kabul edilmez; karşılaştırılabilir toplam maliyet hesaplanamaz olarak işaretlenir.

## 3. Maliyet hesaplama

İnternet/elektrik sözleşmesi için:
`contract_total = Σ(monthly_price_phase × phase_months) + Σ(one_time_fees) + router_costs - eligible_bonus`

Bonus yalnız ödeme zamanı ve koşulu doğrulanmışsa düşülür. 24 aylık toplam, 24 aya bölünmüş aylık ortalama ve kampanya sonrası normal aylık ücret ayrı gösterilir. Elektrik tarifesinde tüketim profili ve kWh girişi olmadan “yıllık maliyet” hesaplanmaz.

Para transferinde:
- Aynı gönderim tutarı ve aynı ödeme/teslim yöntemi için alıcıya geçen tutar kıyaslanır.
- Transfer ücreti, kur marjı ve aracı/alıcı banka kesintisi ayrı gösterilir.
- ECB referans kuru işlem kuru olarak kullanılmaz.

Farklı teknoloji, hız, süre, adres veya bonus koşullarına sahip teklifler eşdeğer değilse toplam maliyet sıralaması yapılmaz.

## 4. Sıralama ve filtre

### Sıralama
- Varsayılan: sağlayıcı adı alfabetik; “önerilen”/“en iyi” varsayılanı yok.
- Kullanıcı seçerse: aylık normal fiyat, 24 aylık toplam, indirme, yükleme, minimum sözleşme süresi.
- 24 aylık toplam maliyet sıralaması yalnız bütün zorunlu maliyet alanları doğrulanmış ve karşılaştırılabilir kayıtlar arasında açılır.
- Affiliate/komisyon değeri sıralama formülüne girmez.
- Eksik veya eski kayıtlar sıralamanın dışında kalır; nedenleri görünür.

### Filtreler
- Teknoloji (DSL/VDSL/FTTH/FTTB/Kabel).
- İndirme ve yükleme hız aralığı.
- Minimum sözleşme süresi (aylık / 12 / 24).
- Router dahil/kira.
- Bölge/adres uygunluğu (yalnız sağlayıcı doğrulaması).
- Kaynak durumu ve son kontrol tarihi.
- Affiliate göster/gizle filtresi varsa varsayılan görünümde reklam kaydı gizlenmez; reklam etiketi her zaman görünür.

## 5. Görünüm

### Desktop
- Karşılaştırma tablosu, açık birim başlıkları: €/ay, €/24 ay, Mbit/s, ay.
- Sağlayıcı/tarife, normal fiyat, indirim dönemi, tek seferlik ücret, router, süre ve kaynak tarihi ayrı kolon.
- Kaynak linki her satırda.
- Filtre ve sıralama klavyeyle kullanılabilir.

### Mobile
- Dar tabloda metin küçültme yerine her teklif bir karta dönüşür.
- İlk ekranda normal aylık fiyat, promosyon süresi, hız, süre ve Werbung etiketi görünür.
- Ek ücretler ve kaynak bilgisi açılır detayda ama gizlenmeden erişilebilir.
- Yatay scroll gerekiyorsa erişilebilir scroll alanı, odak ve kaydırma ipucu gerekir.

## 6. Werbung/Affiliate işaretleme

- Affiliate/sponsored kaydında teklif adı veya CTA'nın hemen yanında görünür **Werbung** etiketi.
- Etiket renk/ikon yanında metinle de yer alır; hover zorunlu değildir.
- Link için uygun `rel="sponsored"` (gerektiğinde `nofollow`) ve yeni sekmede açılıyorsa `rel="noopener noreferrer"`.
- Affiliate olmayan organik kayıt “Werbung” etiketi taşımaz.
- Sayfa başında genel reklam açıklaması ve metodoloji linki.
- Sıralama/filtrede affiliate durumu kullanıcıya açıklanır.

## 7. Veri güncelliği

- Fiyatı bitmiş veya doğrulanamayan teklif “güncel” olarak gösterilmez.
- Önerilen güncellik: fiyat/kampanya kaydı en geç 7 günde bir tekrar kontrol; elektrik fiyatı/koşul değişikliği daha erken olabilir. Bu bir editoryal SLA hedefidir, sağlayıcı garantisi değildir.
- Kaynak URL erişilemiyorsa `data_status=incomplete`; tahminle doldurulmaz.
- Son kontrol tarihi ve geçerlilik tarihi kullanıcıya görünür.
- Kullanıcı kaynak linkine tıklayarak resmi fiyat listesine ulaşabilmeli.

## 8. Erişilebilirlik ve test

- WCAG 2.2 AA hedefi; metin 4.5:1, büyük metin/UI 3:1.
- Sort başlıklarında `aria-sort`; filtreler etiketli; sonuç sayısı `aria-live="polite"`.
- Klavye ile filtre, sıralama, detay ve kaynak linki erişilebilir.
- Reklam etiketi screen reader tarafından okunur.
- 320/360/390 px ve 1120 px viewport testleri.
- Testler: 24 aylık maliyet fazları, bir defalık ücret, bonus koşulu, eksik fiyat, stale kayıt, eşit sıralama, affiliate etiketi, mobil kart dönüşümü, klavye akışı.
- Sıralama sonuçları aynı input ile deterministik olmalı; komisyon/advertising alanı sort key'e dahil edilmemeli.

## 9. Açık kararlar

1. İlk sürümde yalnız internet karşılaştırması mı, yoksa elektrik ve transfer aynı bileşen API'siyle mi desteklensin?
2. 7 günlük kaynak yenileme hedefi operasyonel olarak karşılanabilir mi?
3. 24 aylık toplam maliyet için bonuslar koşul doğrulanmadan hariç mi tutulsun? Öneri: evet.

**Bu belge yalnızca spec'tir. Gerçek sağlayıcı verisi, affiliate bağlantısı veya kod eklenmemiştir.**
