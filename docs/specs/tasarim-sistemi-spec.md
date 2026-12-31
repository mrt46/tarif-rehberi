# Tarif Rehberi — Tasarım Sistemi Spec

**Tarih:** 31.12.2026  
**Durum:** Tasarım kararı/spec; kullanıcı ve Muse onayı bekliyor.  
**Kapsam:** Web sitesi için renk, tipografi, boşluk, grid, kartlar, butonlar, tablolar, form kontrolleri, mobil/masaüstü ve erişilebilirlik. Bu belge herhangi bir framework seçmez.

## 1. Tasarım ilkesi

**Yön:** Güven veren editoryal rehber + sade tüketici aracı. Banka/telekom satış sayfası gibi agresif değil; resmi kamu portalı kadar soğuk da değil.

- İlk görev: kullanıcı sorusuna yanıt bulsun.
- İkinci görev: fiyat/hesaplama varsayımını anlayabilsin.
- Üçüncü görev: kaynağı ve reklam ilişkisini ayırt edebilsin.
- Affiliate/CTA görsel olarak içerikten daha baskın olamaz.
- Türkçe metin içinde Almanca sözleşme terimleri korunur ve kısa açıklanır.

## 2. Renk tokenları

| Token | Değer | Kullanım |
|---|---|---|
| --color-ink | #142B3A | Ana metin, başlık |
| --color-primary | #087E8B | Ana link, birincil buton, aktif navigasyon |
| --color-primary-hover | #06636D | Hover/focus state |
| --color-accent | #9A5A00 | İkincil vurgu, ikon, dikkat |
| --color-background | #F7F9FA | Sayfa arka planı |
| --color-surface | #FFFFFF | Kart ve içerik yüzeyi |
| --color-muted | #4B6472 | İkincil metin |
| --color-border | #DCE5E9 | Ayırıcı ve input sınırı |
| --color-success | #176B45 | Yalnız doğrulanmış başarı durumu |
| --color-warning | #8A4B08 | Uyarı ve veri eskime durumu |
| --color-danger | #A12B2B | Hata/geri döndürülemez durum |

Renk kontrastı ilk tokenlar için WCAG hesaplamasıyla kontrol edildi:
- Ink / white: yaklaşık 14.62:1.
- Primary / white: yaklaşık 4.81:1.
- Accent / white: yaklaşık 5.47:1.
- Muted / white: yaklaşık 6.24:1.

Bunlar normal metin için WCAG AA 4.5:1 eşiğini karşılar. Her yeni renk çifti gerçek foreground/background eşleşmesiyle tekrar ölçülmeli. Renk tek başına anlam taşımamalı; etiket/ikon/metin de kullanılmalı.

## 3. Tipografi

- İlk tercih: sistem sans-serif yığını; dış font servisi zorunlu değil. Offline ve performans önceliği.
- Font stack önerisi: Inter, system-ui, -apple-system, "Segoe UI", sans-serif; lisans/asset kararı onaylanırsa yerel Inter veya başka OFL uyumlu font.
- Türkçe glif kontrolü: İ ı Ş ş Ğ ğ Ü ü Ö ö Ç ç.
- Gövde metni 16–18 px; line-height 1.55–1.7.
- H1 32–40 px desktop, 28–34 px mobile.
- H2 24–30 px desktop, 22–26 px mobile.
- H3 19–22 px; kart başlığı 18–20 px.
- Yardımcı metin minimum 14 px; 12 px altı temel bilgi için kullanılmaz.
- Sayfa başına bir H1; başlık sırası atlanmaz.

## 4. Ölçü ve grid

- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64 px.
- İçerik max-width: 1120 px; uzun metin okuma genişliği 720–760 px.
- Desktop grid: 12 kolon; ana içerik + yan panel yalnız 1024 px üzeri ve yan panel gerçek değer katıyorsa.
- Tablet: 8 kolon veya tek kolon akış.
- Mobile: 360 px taban genişlikte tek kolon; 320 px'de yatay taşma olmamalı.
- Kart radius 12 px; buton/input radius 8 px; gölge çok hafif ve yalnız katman ayrımı için.
- Tıklama hedefi en az 44×44 CSS px; form label alanı hedefin tamamına bağlanmalı.

## 5. Bileşenler

### Navigasyon
- Desktop'ta yatay ana menü, mobilde erişilebilir açılır menü.
- Logo/marka metni; kategori menüleri kısa.
- Aktif kategori metin ve çizgi/ikonla anlaşılır; yalnız renkle değil.

### Kartlar
- Rehber kartı: kategori, başlık, 1–2 satır açıklama, güncelleme tarihi.
- Hesaplayıcı kartı: ne hesaplar, gereken girdiler, formül/varsayım linki.
- Teklif kartı (ileride): normal ücret, indirim dönemi, tek seferlik ücret, minimum süre, teknoloji, kaynak tarihi ve görünür Werbung etiketi.
- Kartların tamamı aynı anda CTA gibi görünmemeli; başlık linki yeterlidir.

### Butonlar
- Primary: bir sayfada tek ana görev için.
- Secondary: outline/neutral.
- Tertiary: metin linki.
- Destructive yalnız silme/geri döndürülemez işlemde.
- CTA metni fiili anlatır: “Hesapla”, “Kaynağı aç”, “Tarife koşullarını gör”; “Hemen kazan” gibi belirsiz pazarlama dili yok.

### Fiyat ve karşılaştırma tabloları
- Mobilde tablo yatay scroll ise ilk sütun sabitlenebilir; ama kart görünümü daha okunur olabilir.
- Başlıklar açık birim içerir: €/ay, €/yıl, Mbit/s, kWh.
- Normal fiyat, indirimli fiyat ve bonus ayrı sütun/etiket.
- Kaynak tarihi ve koşullar tablonun hemen yanında görünür.
- Reklam satırı organik sonuçtan görsel ve metinsel olarak ayrılır.

### Form ve hesaplayıcı
- Her alanın görünür label'ı, birimi ve kısa açıklaması.
- Placeholder label yerine geçmez.
- Hata mesajı alanın yanında ve düzeltme yolu ile.
- Sonuç; varsayımlar, formül, veri tarihi ve sınırlarıyla beraber.
- Kullanıcı girişi varsayılan olarak tarayıcıya/servise gönderilmez; veri saklama varsa ayrı onay ve privacy değerlendirmesi.

### Kaynak ve güven bileşeni
- “Son kontrol” tarihi.
- Kaynak bağlantısı ve sağlayıcı belgesinin geçerlilik tarihi.
- Yazar/editör ve düzeltme linki.
- “Werbung/Affiliate” etiketi linkten önce veya aynı anda görünür.

## 6. Mobil öncelik

- İlk ekran: sayfa amacı, bir cümlelik fayda, ana kategori/araç erişimi.
- İçerik ve hesaplayıcı aynı ekranda sıkıştırılmaz; önce açıklama sonra form veya kullanıcı niyetine göre net bölümleme.
- 360 px genişlikte butonlar tam genişlik veya rahat dokunma alanı.
- Tabloyu küçültüp 10 px yazı yapmak yerine responsive kart satırlarına dönüştür.
- Sticky CTA ilk sürümde yok; kullanılırsa içeriği kapatmadığı, kapatılabilir olduğu ve reklam etiketiyle karışmadığı test edilir.
- Safe-area, sanal klavye, zoom ve portrait/landscape testleri yapılır.

## 7. Masaüstü

- Max-width 1120 px, uzun makale 720–760 px.
- İki kolonlu makalede yan panel yalnız içerik navigasyonu/hesaplayıcı gibi bağlamsal fayda sağlıyorsa.
- Karşılaştırma tablolarında kolonlar hizalı; kaynak tarihi ve koşul görünür.
- Hover tek etkileşim sinyali değildir; klavye focus aynı görünürlükte.
- Geniş ekranlarda satır uzunluğu kontrol edilir; tam genişlik paragraf kullanılmaz.

## 8. Erişilebilirlik

- WCAG 2.2 AA hedefi.
- Klavye ile tüm gezinme; görünür focus.
- Semantik landmark, doğru heading hiyerarşisi, button/link ayrımı.
- Form label ve hata ilişkilendirmesi; aria-live yalnız dinamik sonuç/hata için.
- Metin kontrastı 4.5:1; büyük metin 3:1; UI bileşen sınırı/ikon 3:1.
- 200% zoom ve 320 CSS px genişlikte içerik kaybı/yatay scroll olmaması (gerçek tablo istisnası için erişilebilir scroll kontrolü).
- Animasyon yok veya azaltılmış hareket tercihiyle devre dışı.
- Renk körlüğü için durumlar metin/ikonla da anlatılır.

## 9. Ton ve mikro metin

- Sakin, açıklayıcı, tarafsız Türkçe.
- Alman terimi ilk kullanımda parantez içinde Türkçe açıklanır.
- “En ucuz”, “garantili tasarruf”, “kesin hız” gibi kanıtsız iddia yok.
- Hata mesajı kullanıcıyı suçlamaz; hangi alanı nasıl düzelteceğini söyler.
- Tarih ve kaynak verisi görünür; kaynak açmak kolaydır.

## 10. Görsel dil — sınırlar

Bu spec içinde fotoğraf/illüstrasyon stili ayrıntılı seçilmedi; 10. görev olan görsel dil ayrı PR'da ikon/illüstrasyon ve boş durumları tanımlayacak. Bu nedenle bu belge dekoratif görsel varlık siparişini veya satın almayı yetkilendirmez.

## 11. Kabul kriterleri

1. Renk tokenlarının normal metin kontrastı en az 4.5:1, büyük metin/UI en az 3:1.
2. 320/360/390 px mobil genişlikte temel sayfalar yatay taşma üretmez.
3. 44×44 px minimum etkileşim hedefi sağlanır.
4. 200% zoom'da ana içerik ve form işlevleri kullanılabilir.
5. Klavye ile menü, link, buton ve form akışı tamamlanabilir; focus görünür.
6. Türkçe karakterler her font fallback'inde doğru görünür.
7. Teklif kartında normal/indirimli fiyat, süre, ek ücret, kaynak tarihi ve Werbung ayrımı.
8. Hesaplayıcı sonucu formül, varsayım ve veri tarihiyle sunulur.
9. Renk dışında metin/ikon durum sinyali vardır.
10. Sistem fontlarıyla harici font isteği olmadan temel görünüm çalışır.

## 12. Uygulama kararı

Bu belge tasarım sistemi spec'idir. Ana sayfa, hesaplayıcı veya tablo kodu bu PR'da değiştirilmedi. Kullanıcı/Muse tasarım yönünü onayladıktan sonra ana sayfa zenginleştirme ve bileşen işleri ayrı branch+PR olarak uygulanır. Domain, hosting, font satın alma veya ücretli tasarım aracı yoktur.
