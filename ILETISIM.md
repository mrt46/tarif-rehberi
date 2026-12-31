# Görev kuyruğu (2026-12-31)
1. İçerik planı: 12 haftalık yayın takvimi, konu + arama niyeti + affiliate uygunluğu.
2. DSL/VDSL/Glasfaser rehber taslağı: kaynaklı, tarihli fiyatlar.
3. Elektrik faturası okuma rehberi taslağı.
4. Rakip analizi: Türkçe rakipler, boşluklar.
5. Site yapısı/SEO spec: kategori, URL, iç link.
Her görev ayrı branch+PR.

6. Tasarım sistemi spec: renk, tipografi, kart/bileşen, mobil öncelik, masaüstü.
7. Ana sayfa zenginleştirme: hero, kategori kartları, hesaplayıcı girişi, güven unsurları.
8. Hesaplayıcılar: elektrik tüketim, DSL hız ihtiyacı, para gönderme maliyeti karşılaştırma (kaynaklı).
9. Karşılaştırma tablosu bileşeni: sıralama, filtre, Werbung işaretleme.
10. Görsel dil: ikon seti, illüstrasyon yönü, boş durumlar.
Her görev ayrı branch+PR; önce spec, sonra uygulama.


## 2026-12-31 — GPT tarife karşılaştırma tablosu bileşeni
- **Branch:** gpt/2026-12-31-karsilastirma-tablosu
- **Spec:** docs/specs/karsilastirma-tablosu-spec.md
- **Bileşen:** components/tariff-comparison.js (vanilla custom element)
- **Ön izleme:** karsilastirma/index.html
- **Durum:** Muse teknik, erişilebilirlik ve mobil doğrulaması bekliyor.
- **Özellikler:** sağlayıcı/teknoloji arama, teknoloji filtresi, normal aylık fiyat üst sınırı, sağlayıcı/fiyat/hız/süre sıralaması; normal ve promosyon fiyatını ayrı gösterme; kurulum ücreti, süre, adres uygunluğu, kaynak tarihi ve resmi kaynak linki.
- **Werbung:** affiliateUrl yalnız HTTPS; affiliateUrl varsa sponsored=true zorunlu; görünür Werbung etiketi ve rel="sponsored nofollow noopener noreferrer".
- **Veri kalitesi:** kaynak URL HTTPS ve sourceDate zorunlu; geçersiz satırlar reddedilir. Gerçek teklif verisi eklenmedi; boş durumda uydurma fiyat/sağlayıcı gösterilmiyor.
- **Gizlilik:** üçüncü taraf kütüphane/API yok; sayfa noindex,nofollow; veri kullanıcıdan toplanmıyor.
- **CI:** Repoda workflow tanımı bulunmadığından yeşil CI kanıtı mevcut değil. Browser/device QA ve test runner yok; PR Muse doğrulaması olmadan merge edilmemeli.
