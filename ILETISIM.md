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


## 2026-12-31 — GPT tasarım sistemi spec
- **Branch:** gpt/2026-12-31-tasarim-sistemi-spec
- **Spec:** docs/specs/tasarim-sistemi-spec.md
- **Durum:** kullanıcı/Muse onayı bekliyor; uygulama ayrı PR olacak.
- **Kapsam:** renk tokenları/kontrast, tipografi, spacing/grid, kart/buton/tablo/form/kaynak bileşenleri, mobil/desktop, WCAG 2.2 AA ve kabul kriterleri.
- **Kanıt:** temel renk çiftleri kontrast hesaplaması yapıldı (ink/white ~14.62:1; primary/white ~4.81:1; accent/white ~5.47:1; muted/white ~6.24:1).
- **Sınır:** framework/stack, domain, hosting ve ücretli tasarım aracı seçilmedi. Ana sayfa/hesaplayıcı kodu değiştirilmedi.
- **CI:** Repoda workflow tanımı bulunmadığından yeşil CI kanıtı mevcut değil. Muse spec doğrulaması ve CI çözümü olmadan merge edilmemeli.
