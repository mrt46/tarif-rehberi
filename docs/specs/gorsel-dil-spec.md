# Tarif Rehberi — Görsel Dil Spec

**Tarih:** 31.12.2026  
**Durum:** Görsel dil ve ikon seti; Muse doğrulaması bekliyor.  
**Hedef:** Almanya'daki Türkçe konuşan tüketiciler için güvenilir, sakin, kolay anlaşılır tüketici rehberi.

## 1. Görsel yön

**Ana yön: editoryal çizgi ikonları + sınırlı geometrik illüstrasyon.**

- Fotoğraf ağırlıklı reklam/telekom kampanyası estetiği kullanılmaz.
- Gerçek fatura, sözleşme veya kişisel belge görselleri kullanıcı izni olmadan kullanılmaz.
- İllüstrasyonlar ürün/teknoloji kavramlarını anlatır: sayaç, modem, belge, para akışı, hesap makinesi.
- İnsan karakteri gerekirse soyut, anonim ve stereotipsiz; kültürel/etnik klişe yok.
- İllüstrasyon gerçek sağlayıcı ürünü veya resmi belge gibi görünmemeli.
- Görseller dekoratif; bilgi metin olarak da sunulmalı.

## 2. İkon sistemi

İlk sürümde 24×24 viewBox, stroke-only, 1.8 px çizgi, round cap/join, currentColor.
- Ana ikonlar: internet/router, elektrik/enerji, para transferi, hesaplayıcı, kaynak/doğrulama, boş arama sonucu.
- Aynı çizgi kalınlığı ve optik boyut.
- 16 px küçük inline; 20–24 px navigasyon/kart; 32 px boş durum/başlık.
- Renk bağlamdan gelir; ikon dosyasında sabit renk tanımlanmaz.
- Dekoratif ikon aria-hidden; anlamlı ikonun yanında görünür metin etiketi bulunur.
- Sadece ikon olan butonlarda erişilebilir isim (aria-label) zorunludur.
- Durum rengi tek başına anlam taşımaz.

## 3. İllüstrasyon stili

- 2D flat/vector, geometrik ve az detaylı.
- Ana palet tasarım sistemi tokenlarından; arka plan yüzeyi açık ve sade.
- Gölge yalnız katman ayrımı için; gradient zorunlu değil.
- Ana nesne 1–3 öğe; küçük ekranda tanınabilir.
- Doku/noise, 3D mockup, parlak cam efekti ve stok fotoğraf kullanılmaz.
- Oranlar: 4:3 veya 1:1; hero görseli varsa 16:9.
- İlk sürümde harici görsel servisi veya ücretli illüstrasyon paketi yok; SVG/CSS ile özgün çizim.

## 4. Boş durumlar ve mesajlar

| Durum | Görsel önerisi | Başlık | Açıklama / aksiyon |
|---|---|---|---|
| Henüz teklif yok | Boş tablo + küçük kaynak belgesi ikonu | Henüz doğrulanmış teklif yok | Fiyatlar kaynakla kontrol edilince burada görünür. Şimdilik sağlayıcıların resmi fiyat listelerini inceleyin. |
| Filtre sonucu yok | Filtre simgesi | Bu filtrelerle sonuç bulunamadı | Filtreyi genişletin veya temizleyin. |
| Hesaplayıcı boş | Hesap makinesi ikonu | Hesaplamak için bilgileri girin | Tüketim/fiyat/kur alanlarını doldurun. |
| Eksik kaynak | Belge + uyarı | Kaynak doğrulaması gerekiyor | Kaynak ve geçerlilik tarihi doğrulanmadan fiyat gösterilmez. |
| Çevrimdışı | Basit bağlantı kesildi ikonu | Bağlantı yok | Kaynak sayfaları açılamıyor; kayıtlı fiyatı güncelmiş gibi göstermeyin. |
| Hata | Sade uyarı işareti | İşlem tamamlanamadı | Alanları kontrol edip tekrar deneyin; kullanıcıyı suçlayan dil yok. |

Boş durumlarda sahte sonuç, sahte sağlayıcı, sahte grafik veya “en iyi teklif” gösterilmez.

## 5. Fotoğraf ve görsel lisansı

- İlk sürümde fotoğraf gerekmiyor.
- Sonradan fotoğraf kullanılacaksa lisans, kullanım alanı, attribution ve dosya kaynağı kaydedilir.
- Sağlayıcı logoları yalnız marka kullanım koşulları ve editoryal gereklilik doğrulanırsa kullanılır; logolarla tarafsızlık izlenimi yaratılmaz.
- Kullanıcı faturası/sözleşmesi gerçek kişisel bilgi içerdiği için örnek görselde sentetik, açıkça örnek veri kullanılır.

## 6. Kabul kriterleri

1. İkonların tamamı aynı viewBox, stroke kalınlığı, cap/join ve currentColor kullanır.
2. 16/20/24/32 px boyutlarda anlaşılır.
3. Her dekoratif ikon aria-hidden; anlamlı ikon metinle destekli.
4. 320 px mobilde boş durum metni ve aksiyon taşma yapmaz.
5. Her boş durum doğru başlık, neden ve düzeltme/sonraki adımı sunar.
6. Renk tek başına durum anlatmaz.
7. Stok fotoğraf, lisanssız logo, ücretli görsel varlığı yok.
8. SVG sprite aynı origin'den yüklenir; harici istek yok.

## 7. Uygulama

Bu PR'da özgün SVG sprite ve boş durum rehberi eklenecek. Site sayfalarına ikon entegrasyonu sonraki uygulama PR'larında yapılabilir. Domain, hosting, stok görsel veya ücretli varlık alınmaz.
