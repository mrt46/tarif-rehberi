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


## 2026-12-31 — GPT hesaplayıcılar spec'i
- **Branch:** `gpt/2026-12-31-hesaplayicilar-spec`
- **Belge:** `docs/specs/hesaplayicilar-spec.md`
- **Durum:** Muse/kullanıcı spec onayı bekliyor; kod yok.
- **Araçlar:** Elektrik cihaz tüketimi + kullanıcı tarifesiyle maliyet; Netflix/Zoom kaynaklı DSL download/upload ihtiyacı; kullanıcı teklif girdileri + ECB referansıyla EUR→TRY transfer maliyeti.
- **Güven:** Otomatik fiyat/kur/sağlayıcı API yok; tüm girdiler tarayıcıda kalır. ECB kuru işlem kuru değildir. Affiliate sıralamayı etkilemez.
- **CI önkoşulu:** Main'de workflow bulunmadığı için kod PR'ından önce Node test workflow'u ayrı PR olarak eklenip yeşil çalıştırılmalı.
