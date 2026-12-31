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


## 2026-12-31 — GPT hesaplayıcılar (elektrik, DSL hız, para transferi)
- **Branch:** gpt/2026-12-31-hesaplayicilar
- **Metodoloji/spec:** docs/specs/hesaplayicilar-metodoloji.md
- **Uygulama:** hesaplayicilar/index.html
- **Durum:** Muse teknik/formül ve mobil doğrulaması bekliyor.
- **Elektrik:** kWh × ct/kWh + yıllık Grundpreis; 12 aylık Abschlag ile tahmini fark. Fiyatlar kullanıcı girdisi, tarife API'si yok.
- **DSL:** Netflix FHD 5 / UHD 15 Mbit/s; Zoom grup 720p 2,6/1,8 ve 1080p 3,8/3,0 Mbit/s download/upload. %25 kapasite payı açıkça varsayım ve değiştirilebilir. Kaynaklar Netflix Help Center ve Zoom Support (31.12.2026).
- **Transfer:** Kullanıcı toplam EUR bütçesi, transfer/ek ücret ve teklif kuru girer; net tutar × kur ile alıcı TRY hesaplanır ve alıcı tutarına göre sıralanır. Canlı kur/API veya sağlayıcı önerisi yok.
- **Kanıt:** Metodolojiye test vektörleri eklendi; matematik sonucu doğrulandı: 2 FHD + 1 UHD + 1 Zoom 720p, %25 pay = 34,5 Mbit/s download / 2,25 Mbit/s upload; elektrik 2.000 kWh × 30 ct + 120 €/yıl = 720 €/yıl; 100 €/ay avansla 480 € tahmini Guthaben.
- **Gizlilik:** Tamamen client-side; network request, localStorage, cookie veya backend yok. noindex/nofollow.
- **Sınır:** Tarayıcı/device QA ve CI çalıştırılmadı; repoda workflow yok. Ana sayfadaki hesaplayıcı kartları şu an “hazırlanıyor” gösteriyor; ana sayfa PR #8 Muse merge sonrası ayrı entegrasyon güncellemesi gerektirir.
- **CI:** Yeşil CI kanıtı mevcut değil. PR Muse kod/formül ve mobil incelemesi olmadan merge edilmemeli.
