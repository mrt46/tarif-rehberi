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


## 2026-12-31 — GPT DSL/VDSL/Glasfaser rehberi taslağı
- **Branch:** gpt/2026-12-31-dsl-vdsl-glasfaser-rehberi
- **İçerik:** docs/rehberler/dsl-vdsl-glasfaser-almanya.md
- **Durum:** Muse kaynak ve editoryal doğrulaması bekliyor.
- **Kanıt:** Bundesnetzagentur tüketici sözleşme sayfası; Telekom fiyat listesi (03.12.2026); 1&1 fiyat listesi (21.10.2026'dan itibaren); O₂ Home fiyat listesi (07.10.2026) doğrudan kontrol edildi.
- **Fiyatlar:** Telekom MagentaZuhause M 44,95 €, L 49,95 €, Glasfaser 150 47,95 €, 300 52,95 €; 1&1 DSL 50/100 44,99 €, DSL 250 49,99 € ve 49,95 € bir defalık sağlama ücreti; O₂ Home M DSL/Kabel/LTE/5G 39,99 € ve 49,99 € bağlantı bedeli. Bunlar tarihli liste fiyatlarıdır; promosyon/kişisel teklif değildir. FTTH fiyat ve ek inşaat bedeli ayrıca ayrıştırıldı.
- **Sınır:** Adres bazlı uygunluk/gerçek hız iddiası yok; sağlayıcıların teknolojiye göre değişen ürünleri eşdeğer gibi sıralanmadı. Harcama/hosting/domain yok.
- **CI:** Repoda workflow tanımı bulunmadığından yeşil CI kanıtı mevcut değil. PR doküman taslağıdır; Muse doğrulaması ve CI çözümü olmadan merge edilmemeli.
