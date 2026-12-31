# Tarif Rehberi — üç hesaplayıcı teknik ve içerik spec'i

Tarih: 31.12.2026  
Durum: **Spec; uygulama ayrı kod PR'ı ve CI gerektirir.**  
Kapsam: elektrik tüketimi/maliyeti, DSL hız ihtiyacı, EUR→TRY transfer maliyeti.

## 1. Ortak ürün ilkeleri

- Hesaplamalar tarayıcıda yapılır; form değerleri sunucuya gönderilmez ve localStorage/cookie içine kaydedilmez.
- Sonuç, kullanılan formülü, varsayımları, kaynak tarihini ve belirsizliği gösterir.
- Kullanıcı girdi değerleri olmadan tarife, sağlayıcı fiyatı, kur veya kullanım profili uydurulmaz.
- Araç sonucu sözleşme teklifi, fatura garantisi, profesyonel mali/hukuki tavsiye değildir.
- Form alanlarında görünür label, birim, örnek format, validasyon ve erişilebilir hata mesajı bulunur.
- URL query string içine kullanıcı girdisi eklenmez.
- Affiliate/advertising bağlantısı hesaplayıcı sonuçlarını etkilemez; CTA varsa açık Werbung etiketi taşır.

## 2. Elektrik tüketim ve maliyet hesaplayıcısı

### Amaç
Kullanıcının cihaz gücü ve kullanım süresinden yaklaşık enerji tüketimini hesaplamak; isterse yıllık kWh ve kendi elektrik tarifesi üzerinden yaklaşık maliyeti göstermek.

### Girdiler
- Cihaz adı (serbest metin, opsiyonel).
- Güç: W (pozitif sayı).
- Günlük kullanım: saat/gün (0–24).
- Haftada kaç gün kullanıldığı (0–7) veya gün/yıl (kullanıcıya tek sade alan seçeneği).
- Cihaz adedi (pozitif tam sayı).
- İsteğe bağlı: yıllık toplam kWh (sayaç/fatura verisiyle biliniyorsa cihaz tahmini yerine).
- İsteğe bağlı tarife: Arbeitspreis €/kWh ve Grundpreis €/ay.

### Formül
Cihaz için:
`kWh/yıl = (W × saat/gün × gün/yıl × adet) / 1000`

Yıllık tahmini maliyet:
`Yıllık maliyet = yıllık kWh × Arbeitspreis + 12 × Grundpreis`

Aylık ortalama:
`Yıllık maliyet / 12`

Birden fazla cihaz varsa tüketimler toplanır. Bilinen yıllık sayaç tüketimi girildiyse cihaz tahmini ile toplanmaz; çift sayım engellenir.

### Çıktı
- Cihaz bazında kWh/yıl ve toplam kWh/yıl.
- İsteğe bağlı €/yıl ve €/ay tahmini.
- Kullanıcının girdiği fiyatlar ile hesaplandığını belirten not.
- Cihaz gücünün nominal/etiket değeri olduğu, gerçek tüketimin çalışma modu ve standby durumuna göre değişebileceği uyarısı.

### Kabul kriterleri
1. 100 W × 5 saat/gün × 365 gün / 1000 = 182,5 kWh/yıl golden test.
2. 0 saat veya 0 gün sıfır tüketim verir.
3. Negatif, NaN, sonsuz, saat>24, gün>365, adet<1 reddedilir.
4. Birden fazla cihazın toplamı doğru; bilinen yıllık kWh ile cihaz tahmini aynı anda çift sayılmaz.
5. Arbeitspreis/Grundpreis boşsa maliyet hesaplanmaz; kWh sonucu çalışır.
6. Almanca ondalık virgül desteklenir veya alan içinde net örnek gösterilir.
7. Formül ve kaynak/varsayım metni sonuçla birlikte görünür.

## 3. DSL hız ihtiyacı hesaplayıcısı

### Amaç
Eşzamanlı yayın ve görüntülü toplantı sayısına göre download/upload başlangıç ihtiyacı göstermek. Sağlayıcı tarifesi seçmez ve adres altyapısını tahmin etmez.

### Girdiler
- Aynı anda Netflix HD (1080p) yayın sayısı.
- Aynı anda Netflix 4K yayın sayısı.
- Aynı anda Zoom 1080p video toplantısı sayısı.
- Diğer kullanım için kullanıcı tarafından girilen ek download/upload Mbit/s.
- İsteğe bağlı kapasite payı: varsayılan %25; açıklanmış bir ürün varsayımıdır, resmi standart değildir.

### Kaynak değerleri
- Netflix yardım merkezi: HD 720p için en az 3 Mbit/s, FHD 1080p için 5 Mbit/s, UHD 4K için 15 Mbit/s önerir.
- Zoom destek sayfası: grup 1080p toplantı için 3,8 Mbit/s download ve 3,0 Mbit/s upload önerir.
- Değerler uygulama sağlayıcılarının kendi önerileridir; bütün uygulamalar/cihazlar için garanti değildir.

### Formül
`download = (HD_adet × 5) + (4K_adet × 15) + (Zoom1080_adet × 3.8) + diğer_download`

`upload = (Zoom1080_adet × 3.0) + diğer_upload`

`önerilen = ihtiyaç × (1 + kapasite_pay)`

Sonuç en yakın yukarıdaki pratik tarife basamağına yuvarlanır (50, 100, 250, 500, 1000 Mbit/s). Bu liste ürün pazarı/sağlayıcı bulunabilirliği iddiası değildir. Download ve upload ayrı gösterilir.

### Çıktı
- Tahmini eşzamanlı download ve upload ihtiyacı.
- %25 kapasite payı dahil önerilen başlangıç aralığı.
- Netflix/Zoom kaynak linkleri ve kontrol tarihi.
- Wi-Fi, router, ev içi kablolama, komşu ağ yoğunluğu ve gerçek adres altyapısının sonucu değiştirebileceği uyarısı.

### Kabul kriterleri
1. 1×4K + 1×Zoom 1080p = 18,8 Mbit/s download, 3 Mbit/s upload; %25 pay ile 23,5/3,75.
2. 0 eşzamanlı kullanım + 0 diğer kullanım = 0.
3. Adetler tam sayı ve negatif olamaz.
4. Download ve upload ayrı hesaplanır; yalnız download üzerinden “yeterli” sonucu üretilmez.
5. Sonuçta kullanılan her varsayım görünür.
6. “En iyi tarife” veya “garanti hız” ifadesi yoktur.

## 4. EUR→TRY para transferi maliyet karşılaştırıcısı

### Amaç
Kullanıcının iki sağlayıcıdan aldığı teklif değerlerini aynı gönderim tutarıyla karşılaştırmak. Kur ve ücret otomatik sağlayıcı API'sinden çekilmez; kullanıcı resmi teklif ekranından kendisi girer.

### Girdiler — her teklif için
- Sağlayıcı adı.
- Kaynak URL (teklif/ücret sayfası veya teklif ekranı).
- Teklif kontrol tarihi ve saati.
- Hesaptan toplam çıkacak tutar (EUR; ücret dahil).
- Alıcıya ulaşacağı tutar (TRY) **veya** sağlayıcının teklif ettiği dönüşüm kuru (TRY/EUR).
- Sağlayıcı ayrıca kur/ücret kesiyorsa, kullanıcı toplam çıkış tutarı ve alıcı tutarını teklif ekranından birebir girmeli.
- İsteğe bağlı ECB referans kuru (TRY/EUR) ve tarih.

### Formül
Sağlayıcının alıcıya ulaştırdığı tutar:
- Kullanıcı alıcı tutarını girdiyse aynen kullanılır.
- Yalnız kur ve toplam ücret dahil çıkış tutarı girildiyse `TRY = (toplam EUR çıkış - ayrı kesilen ücret EUR) × sağlayıcı kuru` — ücretin nasıl kesildiği açıkça seçilmelidir.

Etkin kur:
`TRY / hesaptan toplam çıkan EUR`

ECB referansına göre kur farkı maliyeti (yaklaşık):
`gönderilen TRY / ECB referans kuru` ile `toplam EUR çıkış` arasındaki fark.

### Çıktı
- Her sağlayıcı için hesaptan çıkan toplam EUR.
- Alıcıya ulaşan TRY.
- Etkin kur (TRY / toplam EUR).
- Teklifler arasında alıcıya ulaşan TRY farkı.
- ECB referans kuruna göre yaklaşık toplam maliyet farkı; yalnız referans karşılaştırması.
- Teklif URL'si ve kontrol tarihi.

### Sınırlar
- ECB referans kurları bilgilendirme amaçlıdır; ECB bunların işlem amaçlı kullanımını tavsiye etmez. Sağlayıcı işlem kuru yerine geçmez.
- Transfer yöntemi, alıcı ülke/şehir, kart/banka ödemesi, nakit teslim, aracı banka ve alıcı banka kesintileri sonucu değiştirebilir.
- Teklif ekranındaki “recipient gets” tutarı varsa, hesaplayıcının yeniden kur hesaplaması yerine bu tutar esas alınır.
- Kullanıcıdan IBAN, hesap numarası, kimlik veya alıcı kişisel verisi istenmez.

### Kabul kriterleri
1. 100 EUR toplam çıkış, 0 fee ve 55 TRY/EUR = 5.500 TRY.
2. Aynı toplam çıkış ve daha yüksek alıcı tutarı olan teklif daha iyi görünür; eşitlik doğru işlenir.
3. Kur/TRY/ücret boş, negatif veya sonlu değilse hesaplama yapılmaz.
4. ECB referansı girilmemişse referans farkı gizlenir; sağlayıcı teklifi yine hesaplanabilir.
5. Kaynak URL ve teklif zamanı olmadan teklif “kaynak doğrulanmamış” olarak işaretlenir.
6. ECB referansının işlem kuru olmadığı açıkça gösterilir.

## 5. Ortak UX ve teknik gereksinimler

- Üç araç ayrı URL/section: `/hesaplayicilar/elektrik/`, `/hesaplayicilar/dsl-hiz/`, `/hesaplayicilar/para-transferi/`.
- Mobile-first, tek kolon; 320/360/390 px ve desktop 1120 px.
- Form alanları label + birim + hata mesajı; sonuç bölümü `aria-live="polite"`.
- “Sıfırla” kullanıcı girdisini temizler; otomatik reset yok.
- Form submit sayfa yenilemez; hesaplama local.
- Form değerleri loglanmaz, analytics'e aktarılmaz, query string'e yazılmaz.
- Sonuç ekranı formül/varsayım linkini gösterir.
- Kullanıcı girişi paylaşım linki veya URL parametresi oluşturmaz.

## 6. Kaynaklar

- Netflix — [Önerilen internet hızları](https://help.netflix.com/tr/node/306): HD 720p 3 Mbps, FHD 1080p 5 Mbps, UHD 4K 15 Mbps.
- Zoom Support — [Bandwidth requirements](https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0058323): grup 1080p video 3,8/3,0 Mbps (download/upload).
- ECB — [EUR/TRY reference rate](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-try.en.html): referans oranı ve tarih; ECB işlem amaçlı kullanımını tavsiye etmez.
- Elektrik tüketim formülü: `W × saat × gün / 1000` fiziksel birim dönüşümüdür; tarife fiyatı kullanıcı girdisidir. Tüketim örneği resmi tarife/ortalama fiyat olarak sunulmaz.

## 7. Uygulama kapısı

- Önce bu spec Muse ve kullanıcı tarafından incelenir.
- Sonra ayrı kod PR'ı: pure calculation module + unit tests + erişilebilir form UI.
- Kod PR'ı yeşil CI zorunludur. Repo main'de workflow bulunmadığından önce CI workflow/Node test altyapısı PR'ı açılıp merge edilmelidir.
- Gerçek veri entegrasyonu, provider API, live FX, analytics veya storage bu spec kapsamında değildir; ayrı kaynak/izin/gizlilik incelemesi gerektirir.
