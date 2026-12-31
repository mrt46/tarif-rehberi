# Hesaplayıcılar — bağımsız formül doğrulama vektörleri

**Tarih:** 2026-12-31  
**Durum:** Muse teknik/browser doğrulaması bekliyor; yalnız belge, kod değiştirilmedi.

## Kapsam ve yöntem

hesaplayicilar/index.html içindeki elektrik, DSL ve para transferi formlarının gerçek JavaScript formülleri ve input sınırları okundu. Her hesaplayıcı için üç pozitif/normal senaryo elle hesaplandı. Bu belge matematiksel oracle sağlar; bu oturumda browser'da form submit edilmedi ve kodun çıktısı test edilmedi.

## 1. Elektrik maliyeti

Uygulanan formül:
- Enerji maliyeti = yıllık tüketim kWh × Arbeitspreis ct/kWh ÷ 100.
- Yıllık toplam = enerji maliyeti + yıllık Grundpreis.
- 12 aylık avans = aylık Abschlag × 12.
- Fark = yıllık toplam − avans toplamı. Pozitifse ek ödeme, negatifse Guthaben.

| Vaka | kWh/yıl | ct/kWh | Grundpreis €/yıl | Abschlag €/ay | Beklenen enerji € | Beklenen toplam € | Avans € | Beklenen sonuç |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| E1 | 2.000 | 30 | 120 | 100 | 600,00 | 720,00 | 1.200,00 | 480,00 € Guthaben |
| E2 | 0 | 0 | 0 | 0 | 0,00 | 0,00 | 0,00 | 0,00 € fark |
| E3 | 4.500 | 35,5 | 180 | 120 | 1.597,50 | 1.777,50 | 1.440,00 | 337,50 € ek ödeme |

Ek beklenen alanlar:
- E1 aylık ortalama: 720 / 12 = 60,00 €.
- E3 aylık ortalama: 1.777,50 / 12 = 148,125 €; para biçiminde yaklaşık 148,13 €.
- Negatif/boş input reddedilir; sıfır tüketim ve sıfır ücret geçerli (min 0).

## 2. DSL hız ihtiyacı

Uygulanan formül:
- Download = (FHD × 5 + UHD × 15 + Zoom × ZoomDownload) × (1 + pay/100).
- Upload = Zoom × ZoomUpload × (1 + pay/100).
- Zoom 720p grup: 2,6 download / 1,8 upload Mbit/s.
- Zoom 1080p grup: 3,8 download / 3,0 upload Mbit/s.
- FHD ve UHD yayınlar upload'a eklenmiyor.

| Vaka | FHD | UHD | Zoom | Zoom modu | Pay | Beklenen download | Beklenen upload |
|---|---:|---:|---:|---|---:|---:|---:|
| D1 | 2 | 1 | 1 | 720p | %25 | (10+15+2,6)×1,25 = 34,5 Mbit/s | 1,8×1,25 = 2,25 Mbit/s |
| D2 | 0 | 2 | 2 | 1080p | %0 | 30+7,6 = 37,6 Mbit/s | 6,0 Mbit/s |
| D3 | 1 | 0 | 0 | 720p | %50 | 5×1,5 = 7,5 Mbit/s | 0,0 Mbit/s |

Sınırlar:
- FHD/UHD yayın sayısı 0–20 tam sayı; Zoom 0–10 tam sayı; pay 0–100.
- Bu değerler eşzamanlı teorik planlama toplamıdır; hat hızı garantisi değildir.
- Kaynaklar sayfa metninde Netflix Help Center (FHD 5 / UHD 15 Mbit/s) ve Zoom Support (720p grup 2,6/1,8; 1080p grup 3,8/3,0) olarak belirtilmiştir. Kaynakların son sürüm ve tarih kontrolü ayrı editoryal görevdir.

## 3. Para transferi karşılaştırması

Uygulanan formül ve anlam:
- Gönderim tutarı alanı, kullanıcının toplam EUR bütçesidir.
- Her teklif için alıcı tutarı TRY = (toplam bütçe − transfer ücreti − ek ücret) × teklif kuru.
- Toplam ücret = transfer ücreti + ek ücret.
- Teklifler alıcıya geçen TRY tutarına göre azalan sıralanır.
- Referans farkı = toplam bütçe × girilen referans kur − alıcıya geçen TRY. Referans kur canlı teklif değildir.

| Vaka | Toplam bütçe € | Transfer ücreti € | Ek ücret € | Teklif kuru TRY/EUR | Beklenen alıcı tutarı | Referans kuru | Referans farkı |
|---|---:|---:|---:|---:|---:|---:|---:|
| T1 | 100,00 | 2,00 | 1,00 | 35,00000 | 97×35 = 3.395,00 TRY | 36,00000 | 205,00 TRY |
| T2 | 250,00 | 0,50 | 0,00 | 34,20000 | 249,5×34,2 = 8.532,90 TRY | 35,00000 | 217,10 TRY |
| T3 | 50,00 | 4,00 | 1,50 | 36,50000 | 44,5×36,5 = 1.624,25 TRY | boş | Gösterilmez |

Sınırlar ve hata beklentisi:
- Toplam bütçe en az 0,01 €; kur pozitif; ücretler negatif olamaz.
- Ücret + ek ücret, bütçeye eşit veya büyükse teklif reddedilir.
- Bir teklif kısmen doldurulmuşsa ad, ücret ve kur zorunludur.
- En az bir geçerli teklif zorunludur.
- Geçerli teklifler alıcı tutarına göre sıralanır; eşit tutarda mevcut JS sort davranışı korunur.

## 4. Koddan görülen riskler / açıklıklar

1. Transfer alanı “Gönderilecek tutar” olarak etiketlenmiş; formül bunu ücretler dahil toplam bütçe olarak kullanıyor. Kullanıcı metninde bunun “toplam bütçe (ücretler dahil)” şeklinde açık olması gerekir; aksi hâlde gönderilecek net anapara sanılabilir.
2. Transfer karşılaştırması yalnızca kullanıcının girdiği teklifleri karşılaştırır; canlı sağlayıcı teklifi veya kur çekmez. Bu uyarı görünür kalmalı.
3. Elektrik farkında yuvarlama yalnız görüntüleme aşamasında NumberFormat ile olur; iç hesap float hassasiyetindedir. Test toleransı para çıktısında 0,01 € olmalı.
4. DSL kapasite payı varsayımdır; default %25 ve değiştirilebilir. Bu yüzde kaynaklı standart değil, kullanıcıya açık planlama payıdır.

## 5. Önerilen otomatik kabul testleri

- Her tabloda belirtilen vektör için form submit sonrası sonuç metni ve metrikler kontrol edilmeli.
- Para formatı tr-TR locale ile kontrol edilmeli; E3 aylık ortalama 148,13 € gösterilmeli.
- Sıfır, sınır maksimumları, negatifler, boş alanlar ve kısmi transfer teklifi için hata/validasyon testleri eklenmeli.
- Transferde sıralama T1/T2/T3'ün alıcı tutarı değil, farklı teklifler aynı formda girildiğinde beklenen büyükten küçüğe sıralama ile test edilmeli.
- 390×844 mobilde transfer tablosu kendi scroll alanında kalmalı; sayfa yatay taşmamalı.

## Sınırlar

- Üretim kodu/formül değiştirilmedi.
- Bu belge matematiksel bağımsız hesaplamadır; browser/telefon test sonucu değildir.
- Hiçbir sağlayıcı fiyatı, kur veya öneri eklenmedi.
