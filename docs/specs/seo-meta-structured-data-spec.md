# SEO meta etiketleri ve structured data uygulama spec'i

**Tarih:** 31.12.2026  
**Durum:** Uygulama sözleşmesi; domain/kurumsal kimlik ve yayına alma kararı bekleniyor.  
**İlişki:** site-yapisi-seo-spec.md URL mimarisi ve genel SEO ilkelerini tanımlar; bu belge HTML head ve JSON-LD alanlarını somutlaştırır.

## 1. Yayın kapısı: noindex şu an korunmalı

Mevcut ana sayfa ve hesaplayıcı sayfası noindex, nofollow ile işaretlidir. Domain, gerçek işletme/iletişim bilgileri, Impressum/Datenschutz, içerik doğrulaması ve yayın onayı tamamlanmadan bu koruma kaldırılmamalıdır.

- Geliştirme/önizleme: noindex, nofollow; staging robots.txt ile tek başına güvenlik varsayılmaz.
- Canlı ve onaylı sayfa: yalnız gerçekten indekslenmesi isteniyorsa index, follow (veya robots meta hiç yazılmayarak varsayılan davranış).
- Hesaplayıcı sonuçları, kişisel girdiler, query parametreli filtreler ve boş arama sayfaları: indexlenebilir URL üretmez; uygun sayfada noindex/canonical politikası uygulanır.
- Robots.txt engeli, Google'ın noindex meta etiketini görmesini engelleyebilir. Noindex ile robots.txt disallow birbirine karıştırılmamalıdır.

## 2. HTML head alan sözleşmesi

Her indekslenebilir içerik URL'si:

| Alan | Kural |
|---|---|
| title | Sayfaya özgü, doğru ve kısa başlık; marka adı sona eklenebilir. Anahtar kelime doldurma yok. |
| meta description | Sayfanın gerçek içeriğini özetleyen özgün açıklama; snippet uzunluğu/çıkarılacağı garanti edilmez. |
| canonical | Onaylanmış HTTPS host üzerinde mutlak, self-referencing canonical. Domain onaylanmadan gerçek canonical yazılmaz. |
| robots | İndeksleme kararıyla tutarlı; noindex sayfada canonical tek başına indeksleme engeli değildir. |
| html lang | Türkçe içerikte tr; Almanca ayrı sayfa olursa de; hreflang yalnız gerçek, karşılıklı alternatif sayfalar varsa. |
| Open Graph | og:title, og:description, og:type, og:url, og:image, og:locale=tr_TR; URL/görsel gerçek ve erişilebilir olmalı. |
| Twitter/X card | twitter:card=summary_large_image ve gerçek title/description/image. X platformu için zorunlu değildir; paylaşım görünümü için. |
| Charset / viewport | UTF-8 ve mobil viewport mevcut kalmalı. |

### Başlık örnekleri (örnek metin, domain değildir)

- Ana sayfa: Almanya Tarif Rehberi: Elektrik, İnternet ve Mobil | Tarif Rehberi
- Mobil tarife: Almanya Mobil Tarife Rehberi: Prepaid ve Vertrag | Tarif Rehberi
- Gaz faturası: Almanya Gaz Faturası Nasıl Okunur? | Tarif Rehberi
- Hesaplayıcılar: Elektrik, DSL ve Para Transferi Hesaplayıcıları | Tarif Rehberi

Meta açıklama sayfaya özel olmalı; fiyat veya tasarruf vaadi yalnız sayfa bunu güncel ve kaynaklı kanıtlıyorsa yazılabilir. Meta description'da “en ucuz”, “garantili tasarruf” gibi doğrulanmamış iddialar yasak.

## 3. Canonical, hreflang ve URL parametreleri

- Her indekslenebilir sayfada bir adet mutlak canonical bulunur.
- Canonical, yönlendirme zincirine veya 404'e değil, 200 OK nihai URL'ye işaret eder.
- Parametreli sıralama/filtre URL'leri varsayılan olarak indekslenmez; temel kategori/rehber URL'si canonical hedef olabilir.
- Hesap makinesi form girdileri URL'ye yazılmaz; kişisel finansal/tüketim verisi query string'e konmaz.
- Türkçe ana dil sayfası lang=tr; Almanca çeviri gerçekten yayınlanırsa iki yönlü hreflang eşleşmesi ve x-default kararı ayrıca verilir.
- Domain seçilmeden canonical, og:url, sitemap hostu ve Search Console property'si gerçek URL ile doldurulamaz.

## 4. JSON-LD türleri ve alanları

JSON-LD, sayfada görünür olan ve kullanıcıya sunulan bilgilerle aynı olmalıdır. Structured data bir sıralama veya zengin sonuç garantisi değildir.

### 4.1 WebSite

Ana sayfada tek WebSite nesnesi:
- @context: https://schema.org
- @type: WebSite
- name: Tarif Rehberi (marka adı kesinleşirse)
- url: kullanıcı tarafından onaylanmış canonical ana URL
- inLanguage: tr

SearchAction eklenmez; sitede gerçekten çalışan arama özelliği ve desteklenen hedef URL yok.

### 4.2 Organization

Yalnız yayıncı gerçek kişi/şirket ve kimlik bilgileri onaylandıktan sonra:
- @type: Organization
- name, url, logo, email yalnız gerçek ve kamuya açık değerlerle.
- sameAs yalnız kuruluşun gerçekten kontrol ettiği resmi sosyal profiller.
- Legal name, adres, telefon veya kayıt numarası tahmin edilmez.
- İşletme tüzel kişi değilse Organization şeması ile hukuki statü uydurulmaz; uygun Person/Organization kararı hukuki ve editoryal onayla yapılır.

### 4.3 Article / BlogPosting

Rehber ve editoryal makalelerde:
- @type: Article veya BlogPosting
- headline: görünür H1 ile aynı anlamda.
- description: sayfanın gerçek kısa özeti.
- datePublished: gerçek ilk yayın tarihi.
- dateModified: içerikte anlamlı güncelleme yapıldığı gerçek tarih.
- inLanguage: tr.
- author: gerçek yazar veya doğrulanmış editoryal ekip; uydurma kişi yok.
- publisher: Organization bilgisi doğrulanmışsa.
- image: sayfada görünen, lisansı/provenance'ı kayıtlı görselin mutlak URL'si.
- mainEntityOfPage: canonical URL.

Yalnız fiyat kontrol tarihini değiştirmek, makalenin tamamının anlamlı biçimde güncellendiği anlamına gelmiyorsa dateModified sahte biçimde yenilenmez. Fiyat kontrol tarihi ayrıca görünür editoryal metadata olarak gösterilir.

### 4.4 BreadcrumbList

İçerik sayfasında görünür breadcrumb varsa:
- itemListElement sırası 1'den başlar.
- Her ListItem için position, name, item doğru olmalı.
- Son sayfanın item URL'si canonical ile aynı olmalı.
- Görünür breadcrumb ile JSON-LD birebir eşleşmeli.
- Ana sayfa ve kategori yolu gerçek URL mimarisine göre belirlenmeli; hayali kategori URL'si yazılmaz.

### 4.5 WebApplication (hesaplayıcılar)

Hesaplayıcı sayfasında yalnız yardımcı semantik tanım olarak kullanılabilir; Google zengin sonuç özelliği veya sıralama avantajı iddia edilmez. name, applicationCategory, operatingSystem, description gerçek fonksiyonla uyumlu olmalı. Fiyat, ücretli abonelik veya kullanıcı hesabı yoksa offers eklenmez.

### 4.6 Product / Offer / AggregateRating / Review

- Gerçek, güncel, kullanıcıya görünür satıcı teklifi ve fiyat koşulu olmadan Product/Offer eklenmez.
- Affiliate linki tek başına Product veya Offer verisi değildir.
- Sağlayıcı tarifesi üçüncü taraf ürünüdür; yayıncı kendi ürünü gibi işaretlemez.
- Gerçek kullanıcı yorumları yoksa Review/AggregateRating, yıldız veya puan uydurulmaz.
- Kampanya fiyatı, normal fiyat, para birimi, geçerlilik ve stok/uygunluk alanları doğrulanmadan Offer JSON-LD yazılmaz.

### 4.7 FAQPage / HowTo

FAQPage, HowTo veya başka zengin sonuç türleri yalnız güncel Google destek/uygunluk politikası ve görünür sayfa içeriğiyle uyumluysa değerlendirilir. FAQ rich result görünürlüğü çoğu site için garanti değildir; bu türler sırf SERP alanı kazanmak için eklenmez.

## 5. JSON-LD örnek şablonları

Aşağıdaki örneklerde https://DOMAIN-ONAYI-BEKLENIYOR.example yalnız açık placeholder'dır; gerçek siteye kopyalanamaz. Yazar/yayıncı alanları onaylanmadan üretim verisine dönüştürülmez.

### Article örneği

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Almanya'da gaz faturası nasıl okunur?",
  "description": "Gaszähler, m³-kWh dönüşümü, Arbeitspreis ve Abschlag açıklaması.",
  "datePublished": "YYYY-MM-DD",
  "dateModified": "YYYY-MM-DD",
  "inLanguage": "tr",
  "mainEntityOfPage": "https://DOMAIN-ONAYI-BEKLENIYOR.example/rehberler/gaz-faturasi/",
  "author": {
    "@type": "Organization",
    "name": "[ONAYLI YAYINCI/YAZAR]"
  },
  "publisher": {
    "@type": "Organization",
    "name": "[ONAYLI HUKUKİ/YAYINCI ADI]"
  }
}
```

### Breadcrumb örneği

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Ana sayfa",
      "item": "https://DOMAIN-ONAYI-BEKLENIYOR.example/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Gaz faturası rehberi",
      "item": "https://DOMAIN-ONAYI-BEKLENIYOR.example/rehberler/gaz-faturasi/"
    }
  ]
}
```

Bu şablonlar örnektir; placeholder'lar canlı HTML'de kalmamalı. Üretimde JSON-LD script'i güvenli biçimde serialize edilmeli; kullanıcı girdisi JSON-LD içine doğrudan birleştirilmemelidir.

## 6. Uygulama ve doğrulama kapısı

1. Domain, marka adı, yayıncı/yazar, gerçek sayfa URL'leri ve görseller onaylanır.
2. Sayfa bazında title, description, canonical, robots ve OG alanları tanımlanır.
3. JSON-LD görünür içerik ile aynı veriden üretilir; ayrı ve çelişkili metadata kaynağı yaratılmaz.
4. Placeholder, boş alan, null, undefined, yanlış tarih, göreli URL ve duplicate schema kontrol edilir.
5. Google Rich Results Test ve Schema.org Validator ile doğrulanır; her ikisinin çıktısı PR'a eklenir.
6. Search Console'da canonical/indexing kontrol edilir; schema testinin görünürlük garantisi olmadığı açıklanır.
7. HTML head'de duplicate title/description/canonical/OG ve JSON-LD graph tekrarları kontrol edilir.
8. Sayfada görünen fiyat ile structured data fiyatı varsa kaynak tarihi ve geçerlilik aynı olmalı; eski fiyatı schema'da tutmak yasak.

## 7. Kabul kriterleri

- [ ] Domain onaylanana kadar canonical/og:url placeholder'ı gerçek URL gibi yayımlanmıyor.
- [ ] Önizleme ve taslaklarda noindex korunuyor.
- [ ] Her indekslenebilir sayfada benzersiz title/description/canonical var.
- [ ] hreflang yalnız gerçek, iki yönlü dil alternatifi varsa var.
- [ ] WebSite, Organization, Article ve BreadcrumbList türleri yalnız uygun sayfalarda.
- [ ] Yazar/yayıncı ve tarih gerçek; uydurma kişi/şirket/tarih yok.
- [ ] Product/Offer/Review verisi yalnız gerçek, güncel ve görünür teklif/yorum varsa.
- [ ] Structured data görünür içerikle eşleşiyor ve doğrulama raporu saklanıyor.
- [ ] Kullanıcı form girdileri, kişisel bilgiler veya teklif parametreleri schema/URL'ye sızmıyor.
- [ ] SEO meta değişikliği yayına alma onayı değildir; yasal sayfalar ve teknik yayın kapısı tamamlanmış olmalı.

## 8. Resmi kaynaklar

Kaynak kontrol tarihi: **31.12.2026**.

1. [Google Search Central — Introduction to structured data](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
2. [Google Search Central — General structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
3. [Google Search Central — Article structured data](https://developers.google.com/search/docs/appearance/structured-data/article)
4. [Google Search Central — Breadcrumb structured data](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb)
5. [Google Search Central — Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization)
6. [Google Search Central — Canonicalization](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
7. [Google Search Central — Robots meta tag](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)

---

**Not:** Bu belge teknik uygulama spec'idir; SEO sonucu, rich result veya indekslenme garantisi değildir. Canlıya geçiş için gerçek domain ve yayıncı bilgileri ayrıca onaylanmalıdır.
