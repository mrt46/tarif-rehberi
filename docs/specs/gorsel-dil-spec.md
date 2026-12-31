# Tarif Rehberi — görsel dil, ikon ve illüstrasyon spec'i

Tarih: 31.12.2026  
Durum: **Görsel yön spec'i; asset üretimi/satın alma ve kod uygulaması ayrı onay gerektirir.**

## 1. Görsel amaç

Tarif Rehberi; Almanya'daki Türkçe konuşan tüketicilere elektrik, internet ve para transferi konularını açıklayan güvenilir bir editoryal araçtır. Görsel dil:
- sakin, açık, insan odaklı ve güven veren;
- tüketici satış landing page'i gibi agresif olmayan;
- kamu kurumu arayüzü gibi aşırı soğuk olmayan;
- Türkçe/Almanca terimleri anlaşılır kılan;
- fiyat ve reklamı rehber bilgisinden görsel olarak ayıran bir sistem olmalı.

Mevcut renk/tipografi tokenları tasarım sistemi spec'inden alınır; bu belge yeni palet veya font kararı vermez.

## 2. İkon sistemi

### Stil
- Basit, özgün, outline ağırlıklı ikon seti.
- Tek ikon ailesinde aynı stroke kalınlığı, köşe dili ve optik boyut.
- 24×24 viewBox; temel stroke 1.8–2 px; küçük ölçekte detay sayısı azaltılır.
- İkonlar inline SVG olarak paketlenebilir; dış CDN veya ikon fontu yok.
- İkon tek başına eylem veya durum anlatmaz; görünür metin/label eşlik eder.
- Marka/sağlayıcı logoları ikon olarak yeniden çizilmez; lisanslı kullanım olmadan gösterilmez.

### Kategori metaforları
- İnternet: router sinyali, fiber bağlantı ucu, hız göstergesi.
- Elektrik: fatura sayfası, sayaç/kWh, yıldırım.
- Para transferi: EUR→TRY okları, banka/transfer, alıcı tutarı.
- Kaynak/güven: belge + bağlantı, takvim/tarih, doğrulama işareti.
- Uyarı: saat/takvim ve ünlem; renk tek sinyal değildir.

### Kullanım
- Kategori ikonları 32–40 px; inline küçük ikonlar 16–20 px.
- Dokunma hedefi ikonun çizimi değil, en az 44×44 px buton alanıdır.
- Dekoratif ikon `aria-hidden=true`; eylem ikonu butonun erişilebilir adını tamamlar.
- SVG title/desc yalnız karmaşık, bilgi taşıyan illüstrasyonda kullanılır; tekrarlı ekran okuyucu metni oluşturulmaz.

## 3. İllüstrasyon yönü

### Stil önerisi
- 2D geometrik, yumuşak köşeli, sınırlı detay.
- Gerçek marka/router/fatura/para transferi sağlayıcısının ekran görüntüsü yerine özgün ve soyut sahne.
- İnsan figürü gerekiyorsa nötr, kapsayıcı ve stereotip içermeyen siluet; etnik görünüş/kimlik kodu kullanılmaz.
- Alman faturası veya sözleşme örneği temsili olmalı; gerçek müşteri/IBAN/adres/Vertragsnummer kullanılmaz.
- Renk paleti tasarım tokenlarından türetilir; başarı, uyarı ve reklam renkleri birbirine karıştırılmaz.
- Fotoğraf kullanımı MVP'de gerekli değil; performans ve lisans riski nedeniyle öncelik SVG/inline illustration.

### Konu önerileri
1. Ana sayfa hero: üç basit kart/akış metaforu (fatura, bağlantı, transfer), gerçek para/fatura fotoğrafı yok.
2. Elektrik rehberi: örnek fatura üzerinde Grundpreis/Arbeitspreis/kWh alanlarını işaretleyen diyagram.
3. DSL rehberi: FTTC/FTTB/FTTH bağlantı yolunu gösteren kesit çizimi.
4. Para transferi: gönderen → ücret/kur → alıcı tutarı akış diyagramı; kur garantisi iddiası yok.
5. Hesaplayıcılar: girdi → formül → sonuç üç adımlı küçük şema.

## 4. Boş, hata ve durum ekranları

| Durum | Görsel | Metin yönü | Eylem |
|---|---|---|---|
| Henüz veri yok | Sade outline ikon (boş belge/hesap makinesi) | “Henüz hesaplama yapılmadı.” | “Hesaplamaya başla” |
| Filtre sonucu yok | Filtre + boş liste | “Bu filtrelerle doğrulanmış teklif bulunamadı.” | “Filtreleri temizle” |
| Kaynak güncel değil | Takvim/uyarı simgesi | “Kaynak son kontrol tarihini geçti; fiyat güncel kabul edilmiyor.” | “Resmi kaynağı aç” |
| Kaynak erişilemiyor | Bağlantı kopuk belge | “Kaynak şu an açılamıyor; fiyat doğrulanamıyor.” | “Tekrar dene” |
| Form hatası | Alan yanında küçük uyarı | Hangi alanın neden hatalı olduğu, nasıl düzeltileceği | Alanı düzelt |
| Başarılı hesap | Nötr sonuç paneli; küçük check | “Hesaplama tamamlandı. Sonuç girilen değerlere dayanır.” | “Değerleri düzenle” |
| Affiliate/advertising | Metinsel Werbung etiketi | “Bu bağlantı reklam/affiliate bağlantısıdır.” | “Nasıl karşılaştırıyoruz?” |
| Veri eksik | Eksik alan ikon/etiket | “Toplam maliyet hesaplanamıyor; bazı ücretler eksik.” | “Kaynak/ücret alanını tamamla” |

Durum ekranları mizahi/oyuncaklı olmamalı; tüketici kararını küçümsememeli. Başarısız/boş durumda suçlayıcı dil yok.

## 5. Görsel hiyerarşi

- H1 ve doğrudan yanıt ilk sırada.
- Kaynak tarihi ve metodoloji hemen yakınında.
- Fiyat/sonuç kutusu içerik hiyerarşisini ele geçirmez.
- Reklam etiketi CTA ile aynı görüş alanında; hover veya dipnot içine saklanmaz.
- Uyarı metni renk + ikon + metinle gösterilir.
- Dekoratif illüstrasyon içeriğin üstünde değil, yanında veya bölüm başlangıcında.
- Mobilde illüstrasyon içerikten önce gereksiz dikey alan kaplamaz.

## 6. Asset yönetimi ve lisans

Her yeni asset için:
- dosya adı ve boyut,
- kaynak/üretici/araç,
- oluşturulma tarihi,
- lisans ve gerekiyorsa attribution,
- değişiklik/yeniden çizim notu,
- light/dark varyantı (gerekiyorsa),
- SVG sanitization ve erişilebilirlik kontrolü.

Üçüncü taraf logo, ikon paketi, font veya stok görsel lisansı doğrulanmadan depoya eklenmez. Ücretli asset, stok aboneliği veya tasarım aracı için kullanıcı onayı gerekir. Harici runtime URL'si ve hotlink yok.

## 7. Teknik ve performans gereksinimleri

- İlk sürümde SVG/inline CSS; bitmap yalnız gerçek fayda varsa.
- SVG'de script, foreignObject, remote href, gömülü base64 font yok.
- İllüstrasyonların toplam ilk ekran boyut bütçesi 80 KiB gzip hedefi; ölçülmeden başarı iddia edilmez.
- SVG viewBox, width/height ve title/aria kuralları doğrulanır.
- 320/360/390 px ve 1120 px ekranlarda kırpılma/taşma yok.
- prefers-reduced-motion açıkken animasyonlar kapalı; MVP'de animasyon zorunlu değil.
- Renk kontrastı tasarım sistemi spec eşiklerine göre ölçülür.
- Harici font, CDN veya analitik isteği eklenmez.

## 8. Kabul kriterleri

1. İnternet/elektrik/transfer ikonları aynı görsel aileden.
2. İkon tek başına anlam taşımaz; metin etiketi vardır.
3. Boş, filtre yok, kaynak eski, kaynak erişilemiyor, hata ve başarı durumları tanımlı.
4. Werbung her zaman görünür metin etiketiyle ayrılır.
5. Tüm asset'lerin provenance ve lisansı kayıtlı.
6. SVG güvenlik taraması: dış URL, script ve foreignObject yok.
7. 320/360/390/1120 px responsive kontrol.
8. prefers-reduced-motion ile hareket kapalı.
9. İlk ekran illüstrasyon bütçesi ölçülmüş ve raporlanmış.
10. Gerçek kullanıcı verisi içeren fatura/transfer belgesi görseli yok.

## 9. Uygulama sırası

1. Kullanıcı/Muse ikon ve illüstrasyon yönünü onaylar.
2. 3 kategori için birer SVG ikon ve tek bir hero illustration örneği hazırlanır.
3. Asset lisansı/provenance ve performans kontrolü.
4. Boş/hata/eskimiş kaynak durumları uygulanır.
5. 320/390/1120 px screenshot ve klavye/screen reader testi.
6. Her uygulama grubu ayrı branch+PR; kod PR'ında yeşil CI.

**Bu PR yalnızca görsel dil spec'idir. Yeni asset, logo, fotoğraf, font veya kod eklenmemiştir.**
