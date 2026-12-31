# Site analizi (31.12.2026, main b704d99)

Yöntem: Chromium 1280 px ve 360 px tam sayfa (9 sayfa), axe-core, kod okuma.
Test edilmedi: gerçek cihaz, 320 px, %200 zoom, klavye akışı, hesaplayıcı sonuçları, dış linkler, fiyatların kaynaktan doğrulanması.

![Masaüstü: ana, rehber listesi, elektrik, hesaplayıcı, karşılaştırma](img/desktop.jpg)
![Mobil: ana, rehber listesi, elektrik, hesaplayıcı, karşılaştırma, mobil rehberi](img/mobil.jpg)

## P0 (yayın engeli)
| Alan | Bulgu | Düzeltme |
|---|---|---|
| İçerik | DSL ve elektrik rehberlerinde iç editoryal kontrol listesi ("Yayın öncesi ...") okura görünüyor | HTML'den çıkar, docs/ altında tut |
| Güven | Ana sayfa altı "hesaplama sonucu sunmaz" diyor; hesaplayıcılar mevcut ve sayfa "açılabilir" diyor | Metni düzelt |
| Hukuk | Impressum/Datenschutz yalnız taslak (docs/legal), yayın sayfası yok; footer'da iç not var | Gerçek bilgilerle sayfa (kullanıcı onayı), notu kaldır |

## P1
| Alan | Bulgu | Düzeltme |
|---|---|---|
| Tasarım | 6 rehber sayfasında (liste dahil) gövde Times New Roman, link #0000EE. Kök neden: temel body/a stilleri index.html içinde inline, site-visuals.css'te yok | Ortak tokens/base CSS |
| Tasarım | 4 ayrı stil kaynağı (index, hesaplayıcı, karşılaştırma inline + site-visuals.css); header/footer farklı | Tek CSS, tek header/footer |
| Gezinme | /karsilastirma/ yetim (hiçbir sayfadan link yok) | Menüye ekle veya veri gelene kadar bilinçli gizle |
| Gezinme | Ana sayfada mobil ve gaz rehberleri yok; "Tüm rehberler" linki yok | Kart/link ekle |
| Gezinme | İnternet/Elektrik menüsü sayfa içi karta gidiyor; iç sayfalarda ana menü yok | Ortak menü, rehbere link |
| İçerik | Ana sayfada 3 açıklama bölümü kartları tekrarlıyor; güven mesajı 3 kez (hero, bant, panel) | Birleştir |
| İçerik | Transfer rehberi: ECB linki "Deutsche Bundesbank" olarak etiketli | "European Central Bank" |
| İçerik | Ana sayfa güven panelinde Google SEO rehberi okura kaynak olarak sunuluyor | Kaldır, metodoloji sayfasına link |

## P2
| Alan | Bulgu | Düzeltme |
|---|---|---|
| SEO | canonical, Open Graph, favicon, sitemap, robots.txt, 404, JSON-LD yok. noindex kasıtlı, onaya kadar kalsın | seo-meta spec'ini uygula (canonical için domain gerekli) |
| SEO | Rehber listesi ve karşılaştırmada meta description yok; rehberlerde description = başlık + marka | Özgün açıklama |
| A11y | .table-scroll klavyeyle odaklanamıyor (mobil, 4 rehber) | tabindex="0", role="region", aria-label |
| A11y | .brand aria-label görünen metinle uyuşmuyor | aria-label'ı düzelt |
| A11y | İçindekiler/yan panel/metin linklerinde dokunma hedefi spec'teki 44 px altında | padding artır |
| A11y | Tabloların başlık satırı td/scope=row; thead yok | thead + th scope="col" |
| Mobil | 360 px'te yatay taşma yok; rehberler çok uzun (elektrik ~11.000 px), içindekiler ilk ekranı kaplıyor | details ile katlanır TOC |
| Görsel | Kapaklar/illüstrasyonlar genel; hero'da ürün gösteren görsel yok; kart içinde illüstrasyon + ikon tekrarı | Tek görsel; örnek fatura anatomisi (temsili) |
| Görsel | Hesaplayıcı: tek uzun sayfa, sekme/atlama menüsü yok; download/upload çubukları karşılaştırma için zayıf | Sayfa içi menü; DSL tarife bandı göstergesi |
| İçerik | Eksik: kira/Nebenkosten, Rundfunkbeitrag, sigorta, sözleşme feshi (Kündigung), taşınma, metodoloji/hakkında/iletişim sayfaları | Yayın takvimine ekle |

## Sıra (ayrı branch+PR, ekran görüntülü)
1. Tasarım sistemi (ortak CSS)
2. Rehber şablonu (P1 tipografi, P0 iç notlar, tablo a11y, TOC)
3. Ana sayfa (P0 metin, gezinme, zenginleştirme)
4. Hesaplayıcı görselleştirme

Not: repoda CI yok.
