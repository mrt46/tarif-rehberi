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


## 2026-12-31 — GPT görsel dil ve ikon seti
- **Branch:** gpt/2026-12-31-gorsel-dil
- **Spec:** docs/specs/gorsel-dil-spec.md
- **Asset:** assets/icons.svg
- **Durum:** Muse görsel/teknik incelemesi bekliyor.
- **Kapsam:** özgün 6 ikon (internet, elektrik, transfer, hesaplayıcı, kaynak doğrulama, boş arama), çizgi/ölçek/renk kuralları, illüstrasyon yönü ve 6 boş durum metin/aksiyon örneği.
- **Tasarım:** 24×24 viewBox, stroke-only, 1.8px, round cap/join, currentColor; stok fotoğraf/harici ikon paketi/ücretli varlık yok.
- **Sınır:** İkonlar mevcut ana sayfaya henüz bağlanmadı; PR #8'in Muse merge ve görsel kontrolünden sonra ayrı entegrasyon değişikliği gerekir. Boş durum metinleri spec düzeyinde; gerçek sayfalara uygulanması ilgili bileşen PR'larında.
- **CI:** Repoda workflow tanımı bulunmadığından yeşil CI kanıtı mevcut değil. SVG/erişilebilirlik/browser QA Muse doğrulaması bekliyor; merge edilmemeli.
