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


## 2026-12-31 — GPT elektrik faturası rehberi taslağı
- **Branch:** gpt/2026-12-31-elektrik-faturasi-rehberi
- **İçerik:** docs/rehberler/elektrik-faturasi-nasil-okunur.md
- **Durum:** Muse kaynak ve editoryal doğrulaması bekliyor.
- **Kanıt:** Bundesnetzagentur Rechnungen / Preise und Abschläge, Verbraucherzentrale Strom/Gas-Rechnung ve EnWG §§40, 40b birincil/resmi metinleri kontrol edildi.
- **Kapsam:** Arbeitspreis, Grundpreis, kWh/Zählerstand, tahmini tüketim, Abschlag, Nachzahlung/Guthaben, bonus, fiyat değişikliği ve hata itiraz kontrolü.
- **Fiyatlar:** Güncel tarife rakamı eklenmedi; bu içerik fatura okuma rehberidir. Formül ve açıkça temsili matematik örneği kullanıldı; uydurma tarife fiyatı yok.
- **Sınır:** Hukuki/ödeme kararı tavsiyesi verilmedi; gecikme/itirazda somut durum için tüketici danışmanlığına yönlendirildi.
- **CI:** Repoda workflow tanımı bulunmadığından yeşil CI kanıtı mevcut değil. PR taslak içeriktir; Muse incelemesi ve CI çözümü olmadan merge edilmemeli.
