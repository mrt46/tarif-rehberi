# Hesaplayıcılar — Metodoloji ve Kabul Spec

Tarih: 31.12.2026
Durum: Uygulama eşliğinde teknik spec; Muse doğrulaması bekliyor.

## Genel ilkeler
- Üç araç da tamamen tarayıcıda hesap yapar; veri sunucuya gönderilmez ve localStorage/cookie kullanılmaz.
- Fiyat, ücret, kur ve tüketim varsayımı otomatik uydurulmaz; kullanıcı girdisi veya açıkça kaynaklı teknik katsayı kullanılır.
- Sonuçlar tahmin/karşılaştırma amaçlıdır; sağlayıcı teklifi veya garanti değildir.
- Formüller, birimler, kaynaklar, tarih ve hariç tutulan maliyetler görünür olmalıdır.

## 1. Elektrik maliyeti
Girdiler: yıllık tüketim kWh, Arbeitspreis ct/kWh (brüt), Grundpreis €/yıl (brüt), aylık Abschlag €.

Formüller:
- Enerji maliyeti = yıllık kWh × (ct/kWh ÷ 100)
- Tahmini yıllık maliyet = enerji maliyeti + yıllık Grundpreis
- Aylık ortalama = yıllık maliyet ÷ 12
- Yıllık avans = aylık Abschlag × 12
- Tahmini fark = yıllık maliyet − yıllık avans (pozitif ek ödeme, negatif Guthaben)

Hariç: tarife döneminde fiyat değişimi, sayaç/ölçüm ek ücretleri, bonus, vergi değişikliği, özel ödeme takvimi. Kullanıcı bu kalemleri ayrıca incelemelidir. Fiyat yapısı için Bundesnetzagentur.

## 2. DSL hız ihtiyacı
Kullanıcı eşzamanlı Netflix FHD (1080p) akış sayısı, UHD (4K) akış sayısı, Zoom grup toplantısı sayısı ve Zoom toplantı kalite seviyesi girer.
- Netflix FHD: 5 Mbit/s indirme / akış.
- Netflix UHD: 15 Mbit/s indirme / akış.
- Zoom grup 720p: 2.6 Mbit/s indirme + 1.8 Mbit/s yükleme / toplantı.
- Zoom grup 1080p: 3.8 Mbit/s indirme + 3.0 Mbit/s yükleme / toplantı.
- İhtiyaç = eşzamanlı iş yükü toplamı × (1 + kullanıcı tarafından seçilen rezerv yüzdesi / 100). Varsayılan rezerv %25'tir; bu bir mühendislik payı varsayımıdır, sağlayıcı/Netflix/Zoom tavsiyesi değildir.

Hariç: oyun gecikmesi, Wi-Fi kalitesi, bina içi kablolama, VPN, bulut yedekleme, aynı anda yapılabilecek diğer indirmeler, ISP hız değişkenliği. Upload ayrıca gösterilir; yalnız download'a göre tarife seçilmemelidir. Sonuç tarife önerisi değildir.

Kaynaklar: Netflix Help Center hız önerileri; Zoom Support grup video toplantısı bant genişliği gereksinimleri (31.12.2026 kontrol).

## 3. Para transferi maliyeti
Girdiler: gönderici toplam bütçesi (transfer + ücretler dahil EUR); her sağlayıcı için sağlayıcı adı, toplam transfer ücreti EUR, teklif kuru TRY/EUR, banka/kart gibi ek masraf EUR.

- Net transfer tutarı = gönderici toplam bütçesi − transfer ücreti − ek masraf.
- Alıcıya ulaşan = net transfer tutarı × sağlayıcı kuru.
- Kullanıcı referans kuru girerse karşılaştırma referansı = toplam bütçe × referans kuru; fark TRY = referans tutar − alıcıya ulaşan.
- Sıralama yalnız alıcıya geçen TRY miktarına göre; eşitlikte toplam ücret ve kur ayrı gösterilir.

Kur girdisi sağlayıcının teklif ekranından aynı anda alınmalıdır. Fiyat/kur canlı API ile çekilmez; araç canlı fiyat iddiasında bulunmaz. Limit, ödeme yöntemi, alıcı teslim şekli, hafta sonu marjı ve banka ek ücretleri sağlayıcıdan teyit edilmelidir.

## Doğrulama testleri
- Boş/negatif/NaN girdiler hesaplamayı durdurmalı.
- Sıfır tüketim + sıfır temel ücret = 0 € yıllık maliyet.
- 2.000 kWh, 30 ct/kWh, 120 €/yıl temel ücret = 720 €/yıl.
- 100 € aylık avans ile aynı örnek = 480 € tahmini Guthaben.
- 2 Netflix FHD + 1 UHD + 1 Zoom grup 720p, %25 rezerv = 34.5 Mbit/s download; 2.25 Mbit/s upload.
- Transferde net transfer tutarı sıfır veya negatif olursa satır reddedilmeli.
- Aynı tutar/kuru daha yüksek toplam ücret alan sağlayıcı daha az alıcı tutarı göstermeli.
- Transfer kuru veya ücretleri boşsa sonuç üretilmemeli.
- Tüm girdiler sayfa yenilendiğinde kalıcı saklanmamalı; harici network request yapılmamalı.

## Kaynaklar
- https://www.bundesnetzagentur.de/DE/Vportal/Energie/PreiseAbschlaege/start.html
- https://help.netflix.com/tr/node/306
- https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0066166
