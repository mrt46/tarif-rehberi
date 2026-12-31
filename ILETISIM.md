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


## 2026-12-31 — GPT ana sayfa zenginleştirme prototipi
- **Branch:** gpt/2026-12-31-ana-sayfa-zenginlestirme
- **Uygulama:** index.html
- **Durum:** Muse görsel/teknik incelemesi bekliyor; canlı yayın değil.
- **İçerik:** Hero, 3 kategori kartı (internet/elektrik/para transferi), 3 hesaplayıcı girişi (hazırlanıyor durumu), güven/kaynak paneli, mobil menü ve footer.
- **Tasarım:** Önceki tasarım sistemi spec tokenları kullanıldı; sistem fontları, responsive CSS, semantik HTML, skip link, focus görünürlüğü, reduced-motion ve mobil tek kolon.
- **Kanıt:** Harici font/analytics/affiliate script yok; kaynak bağlantıları Bundesnetzagentur, Verbraucherzentrale ve Google Search Central. Meta robots noindex,nofollow eklendi; canonical/domain belirlenmedi.
- **Sınır:** Hesaplayıcılar çalışır durumda değil ve açıkça hazırlanıyor etiketi taşıyor. Impressum/Datenschutz tamamlanmadan canlı yayına alınmamalı. Domain/hosting/harcama yok.
- **CI:** Repoda workflow tanımı bulunmadığından yeşil CI kanıtı mevcut değil. PR doküman+statik prototip; Muse incelemesi ve CI çözümü olmadan merge edilmemeli.
