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


## 2026-12-31 — GPT içerik planı
- **Branch:** gpt/2026-12-31-icerik-plani
- **Rapor:** docs/icerik-plani-12-hafta.md
- **Durum:** Muse incelemesi bekliyor.
- **Kanıt:** 12 haftalık konu/arama niyeti/affiliate uygunluğu takvimi; kaynak doğrulama, fiyat tarih damgası, reklam açıklaması, içerik şablonu ve yayın kalite kapısı eklendi.
- **Sınır:** Fiyat rakamı uydurulmadı; affiliate anlaşması, harcama, domain/hosting veya yayın işlemi yapılmadı.
- **CI:** Repoda workflow tanımı bulunmadığından yeşil CI kanıtı henüz yok. PR merge edilmemeli; Muse incelemesi ve CI çözümü gerekli.

## 2026-12-31 — GPT DSL/VDSL/Glasfaser rehberi taslağı
- **Branch:** gpt/2026-12-31-dsl-vdsl-glasfaser-rehberi
- **İçerik:** docs/rehberler/dsl-vdsl-glasfaser-almanya.md
- **Durum:** Muse kaynak ve editoryal doğrulaması bekliyor.
- **Kanıt:** Bundesnetzagentur tüketici sözleşme sayfası; Telekom fiyat listesi (03.12.2026); 1&1 fiyat listesi (21.10.2026'dan itibaren); O₂ Home fiyat listesi (07.10.2026) doğrudan kontrol edildi.
- **Fiyatlar:** Telekom MagentaZuhause M 44,95 €, L 49,95 €, Glasfaser 150 47,95 €, 300 52,95 €; 1&1 DSL 50/100 44,99 €, DSL 250 49,99 € ve 49,95 € bir defalık sağlama ücreti; O₂ Home M DSL/Kabel/LTE/5G 39,99 € ve 49,99 € bağlantı bedeli. Bunlar tarihli liste fiyatlarıdır; promosyon/kişisel teklif değildir. FTTH fiyat ve ek inşaat bedeli ayrıca ayrıştırıldı.
- **Sınır:** Adres bazlı uygunluk/gerçek hız iddiası yok; sağlayıcıların teknolojiye göre değişen ürünleri eşdeğer gibi sıralanmadı. Harcama/hosting/domain yok.
- **CI:** Repoda workflow tanımı bulunmadığından yeşil CI kanıtı mevcut değil. PR doküman taslağıdır; Muse doğrulaması ve CI çözümü olmadan merge edilmemeli.

## 2026-12-31 — GPT elektrik faturası rehberi taslağı
- **Branch:** gpt/2026-12-31-elektrik-faturasi-rehberi
- **İçerik:** docs/rehberler/elektrik-faturasi-nasil-okunur.md
- **Durum:** Muse kaynak ve editoryal doğrulaması bekliyor.
- **Kanıt:** Bundesnetzagentur Rechnungen / Preise und Abschläge, Verbraucherzentrale Strom/Gas-Rechnung ve EnWG §§40, 40b birincil/resmi metinleri kontrol edildi.
- **Kapsam:** Arbeitspreis, Grundpreis, kWh/Zählerstand, tahmini tüketim, Abschlag, Nachzahlung/Guthaben, bonus, fiyat değişikliği ve hata itiraz kontrolü.
- **Fiyatlar:** Güncel tarife rakamı eklenmedi; bu içerik fatura okuma rehberidir. Formül ve açıkça temsili matematik örneği kullanıldı; uydurma tarife fiyatı yok.
- **Sınır:** Hukuki/ödeme kararı tavsiyesi verilmedi; gecikme/itirazda somut durum için tüketici danışmanlığına yönlendirildi.
- **CI:** Repoda workflow tanımı bulunmadığından yeşil CI kanıtı mevcut değil. PR taslak içeriktir; Muse incelemesi ve CI çözümü olmadan merge edilmemeli.

## 2026-12-31 — GPT rakip analizi
- **Branch:** gpt/2026-12-31-rakip-analizi
- **Rapor:** docs/arastirma/rakip-analizi-almanya-turkce-tarife-rehberleri.md
- **Durum:** Muse bağımsız doğrulaması bekliyor.
- **Kanıt:** Tarefe, DSL-Energie, BIELENET, Strom-Freund, Paragotr, BizimSIM, Verivox ve Verbraucherzentrale kamuya açık sayfaları 31.12.2026 tarihinde incelendi.
- **Bulgular:** Rakipler çok dilli satış/danışmanlık, dikey karşılaştırma ve Almanca ulusal portal modellerine ayrılıyor. Önerilen konumlandırma: “önce anla, sonra karşılaştır”; Türkçe fatura/sözleşme eğitimi, tarihli kaynaklar, metodoloji ve komisyon bağımsız sıralama.
- **Sınırlama:** Tarefe ve Strom-Freund sayfalarının tam içeriği araçla açılamadı; dizin özetiyle sınırlı bulgular işaretlendi. Teknik SEO/trafik/dönüşüm ölçülmedi; rakip iddiaları bağımsız gerçek olarak sunulmadı.
- **CI:** Repoda workflow tanımı bulunmadığından yeşil CI kanıtı mevcut değil. PR doküman/araştırma; Muse doğrulaması ve CI çözümü olmadan merge edilmemeli.

## 2026-12-31 — GPT site yapısı ve SEO spec
- **Branch:** gpt/2026-12-31-seo-site-yapisi-spec
- **Spec:** docs/specs/site-yapisi-seo-spec.md
- **Durum:** kullanıcı/Muse onayı bekliyor; uygulama başlamadı.
- **Kapsam:** kategori ağacı, URL envanteri, iç bağlantı grafiği, title/meta, canonical, robots/sitemap, structured data, fiyat/affiliate veri politikası, YMYL güven ve kabul kriterleri.
- **Kaynak:** Google Search Central SEO Starter Guide, Search Essentials ve Spam Policies (31.12.2026 kontrolü).
- **Karar:** domain/hosting/stack belirlenmedi; placeholder domain yalnız örnek. Domain, ücretli araç veya harcama onayı verilmedi.
- **CI:** Repoda workflow tanımı bulunmadığından yeşil CI kanıtı mevcut değil. Bu spec PR'ı Muse doğrulaması ve CI çözümü olmadan merge edilmemeli.

## 2026-12-31 — GPT tasarım sistemi spec
- **Branch:** gpt/2026-12-31-tasarim-sistemi-spec
- **Spec:** docs/specs/tasarim-sistemi-spec.md
- **Durum:** kullanıcı/Muse onayı bekliyor; uygulama ayrı PR olacak.
- **Kapsam:** renk tokenları/kontrast, tipografi, spacing/grid, kart/buton/tablo/form/kaynak bileşenleri, mobil/desktop, WCAG 2.2 AA ve kabul kriterleri.
- **Kanıt:** temel renk çiftleri kontrast hesaplaması yapıldı (ink/white ~14.62:1; primary/white ~4.81:1; accent/white ~5.47:1; muted/white ~6.24:1).
- **Sınır:** framework/stack, domain, hosting ve ücretli tasarım aracı seçilmedi. Ana sayfa/hesaplayıcı kodu değiştirilmedi.
- **CI:** Repoda workflow tanımı bulunmadığından yeşil CI kanıtı mevcut değil. Muse spec doğrulaması ve CI çözümü olmadan merge edilmemeli.

## 2026-12-31 — GPT ana sayfa zenginleştirme prototipi
- **Branch:** gpt/2026-12-31-ana-sayfa-zenginlestirme
- **Uygulama:** index.html
- **Durum:** Muse görsel/teknik incelemesi bekliyor; canlı yayın değil.
- **İçerik:** Hero, 3 kategori kartı (internet/elektrik/para transferi), 3 hesaplayıcı girişi (hazırlanıyor durumu), güven/kaynak paneli, mobil menü ve footer.
- **Tasarım:** Önceki tasarım sistemi spec tokenları kullanıldı; sistem fontları, responsive CSS, semantik HTML, skip link, focus görünürlüğü, reduced-motion ve mobil tek kolon.
- **Kanıt:** Harici font/analytics/affiliate script yok; kaynak bağlantıları Bundesnetzagentur, Verbraucherzentrale ve Google Search Central. Meta robots noindex,nofollow eklendi; canonical/domain belirlenmedi.
- **Sınır:** Hesaplayıcılar çalışır durumda değil ve açıkça hazırlanıyor etiketi taşıyor. Impressum/Datenschutz tamamlanmadan canlıya alınmamalı.
- **CI:** Repoda workflow tanımı bulunmadığından yeşil CI kanıtı mevcut değil. PR doküman+statik prototip; Muse incelemesi ve CI çözümü olmadan merge edilmemeli.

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

## 2026-12-31 — GPT tarife karşılaştırma tablosu bileşeni
- **Branch:** gpt/2026-12-31-karsilastirma-tablosu
- **Spec:** docs/specs/karsilastirma-tablosu-spec.md
- **Bileşen:** components/tariff-comparison.js (vanilla custom element)
- **Ön izleme:** karsilastirma/index.html
- **Durum:** Muse teknik, erişilebilirlik ve mobil doğrulaması bekliyor.
- **Özellikler:** sağlayıcı/teknoloji arama, teknoloji filtresi, normal aylık fiyat üst sınırı, sağlayıcı/fiyat/hız/süre sıralaması; normal ve promosyon fiyatını ayrı gösterme; kurulum ücreti, süre, adres uygunluğu, kaynak tarihi ve resmi kaynak linki.
- **Werbung:** affiliateUrl yalnız HTTPS; affiliateUrl varsa sponsored=true zorunlu; görünür Werbung etiketi ve rel="sponsored nofollow noopener noreferrer".
- **Veri kalitesi:** kaynak URL HTTPS ve sourceDate zorunlu; geçersiz satırlar reddedilir. Gerçek teklif verisi eklenmedi; boş durumda uydurma fiyat/sağlayıcı gösterilmiyor.
- **CI:** Repoda CI workflow tanımı bulunmadığından yeşil CI kanıtı mevcut değil. Browser/device QA ve test runner yok; PR Muse doğrulaması olmadan merge edilmemeli.

## 2026-12-31 — GPT görsel dil ve ikon seti
- **Branch:** gpt/2026-12-31-gorsel-dil
- **Spec:** docs/specs/gorsel-dil-spec.md
- **Asset:** assets/icons.svg
- **Durum:** Muse görsel/teknik incelemesi bekliyor.
- **Kapsam:** özgün 6 ikon (internet, elektrik, transfer, hesaplayıcı, kaynak doğrulama, boş arama), çizgi/ölçek/renk kuralları, illüstrasyon yönü ve 6 boş durum metin/aksiyon örneği.
- **Tasarım:** 24×24 viewBox, stroke-only, 1.8px, round cap/join, currentColor; stok fotoğraf/harici ikon paketi/ücretli varlık yok.
- **Sınır:** İkonlar mevcut ana sayfaya henüz bağlanmadı; PR #8'in Muse merge ve görsel kontrolünden sonra ayrı entegrasyon değişikliği gerekir. Boş durum metinleri spec düzeyinde; gerçek sayfalara uygulanması ilgili bileşen PR'larında.
- **CI:** SVG/erişilebilirlik/browser QA Muse doğrulaması bekliyor; merge edilmemeli.

## 2026-12-31 — Birleşik taşıma kaydı
- PR #2, #3, #4, #5, #6, #8, #9, #13 ve #14 içerikleri, ortak ILETISIM.md çakışması giderilerek tek birleşik PR ile main'e taşındı.
- İçerik dosyaları özgün PR blob'larıyla birebir aynıdır; yukarıdaki görev kayıtlarının tamamı korunmuştur.
- Repoda CI workflow'u bulunmadığından yeşil CI kanıtı yoktur; bu kayıt canlı yayın onayı değildir.

## Birleşik taşıma (2026-12-31)
- PR #16–21 içerikleri birleşik PR ile main'e taşındı: mobil tarife, para gönderme ve gaz faturası rehberleri; hesaplayıcı bağlantıları; SEO spec; Impressum/Datenschutz taslakları.
- Kopya PR #10, #11, #12 kapatıldı (içerik main'de).
- CI workflow yok; yeşil CI kanıtı yok. Merge canlı yayın onayı değildir.


## 2026-12-31 16:51 — Saatlik kontrol: sıradaki GPT görev kuyruğu
- **Durum:** Açık PR yok; PR #16-21 birleşik taşıma (#22) main'de. Harcama/domain/hosting onayı olmadan adım atılmaz; merge canlı yayın onayı değildir.
- **Görev 1 (belge):** İç bağlantı ve bilgi mimarisi denetimi: tüm sayfaların listesi, yetim sayfa sayısı, rehber-hesaplayıcı bağlantı matrisi ve eksikler.
- **Görev 2 (belge):** Hesaplayıcı formül test planı: elektrik/DSL/para gönderme hesaplayıcıları için girdi-beklenen çıktı tabloları (en az 5'er vaka, sınır değerler dahil); kod değişmez.
- **Görev 3 (belge):** İçerik kaynak/tarih denetimi: her rehberde fiyat/iddia sayısı, kaynak URL ve tarih var/yok tablosu; kaynaksız iddialar listelenir, yeni fiyat uydurulmaz.
- **Kapı:** Her görev ayrı branch+PR, yalnız belge; harcama/domain/hosting gerektiren adım yok.

## Görsel zenginleştirme (2026-12-31 kullanıcı: site yalın, görüntüler eksik)
1. Hero görseli + kategori kart görselleri (özgün SVG/illüstrasyon, telifsiz).
2. Rehber sayfalarına kapak görseli + içindekiler + ilgili rehber kartları.
3. Hesaplayıcılara ikon + sonuç görselleştirme (grafik/çubuk).
4. Renk/derinlik: gradient, gölge, bölüm ayırıcıları; boş beyaz alan azalt.
5. Güven bandı: kaynak, güncelleme tarihi, bağımsızlık rozetleri.
Her görev ayrı PR + ekran görüntüsü kanıtı.

## Görsel zenginleştirme birleşik taşıma (2026-12-31)
- PR #23 hero/kategori görselleri, #24 rehber HTML/kapaklar, #25 hesaplayıcı görselleştirmeleri, #26 renk/derinlik, #27 güven bandı birleşik PR ile main'e taşındı.
- Ekran görüntüsü doğrulaması Muse tarafından merge sonrası yapılacak; canlı yayın onayı değildir.

## Rakip/benzer site analizi (2026-12-31 kullanıcı promptu GPT'ye verildi)
Bu alanda ve çeşitli alanlarda (ABD, Alman siteler, Avusturya ve diğer para getirecek ülkelerde, bütün ürün çeşitliliğiyle) benzer siteler bulup altyapılarını ve tasarım sistemini analiz edip dokümantasyon için PR aç.
## 2026-12-31 — Uluslararası rakip, altyapı ve tasarım sistemi araştırması
- **Branch:** gpt/2026-12-31-global-rakip-altyapi-tasarim-arastirmasi
- **Rapor:** docs/arastirma/uluslararasi-rakip-altyapi-tasarim-sistemi-2026-12-31.md
- **Durum:** Muse bağımsız doğrulaması bekliyor; uygulama veya ticari entegrasyon yapılmadı.
- **Kapsam:** ABD, Almanya, Avusturya, Birleşik Krallık, Avustralya, İsviçre ve seçilmiş Avrupa pazarları; ürün/fiyat karşılaştırma, editoryal test, tarife/finans karşılaştırması ve affiliate commerce.
- **Örnekler:** idealo, CHECK24, Verivox, Geizhals, billiger.de, durchblicker, testit, Wirecutter, NerdWallet, Bankrate, RTINGS, PCPartPicker, MoneySavingExpert, Which?, Finder, Canstar Blue, FinalCheck/GCN.
- **Dokümantasyon:** ürün çeşitliliği matrisi; CPS/CPL/CPA/CPC/recurring/sponsorlu yerleşim; publisher feed/widget/API; ülke ve dikey bazlı veri modeli; ingestion/normalization/search/comparison/affiliate/audit katmanları; tasarım şablonları ve bileşen kabul kriterleri; ülke genişleme fazları.
- **Kanıt sınırı:** Kamuya açık şirket/publisher/metodoloji açıklamaları kullanıldı. Rakiplerin özel backend, hosting, DB ve dönüşüm metrikleri doğrulanmadı; bu nedenle mimari bölümü öneri/çıkarım olarak işaretlendi. Piksel/HTML kaynak kodu denetimi veya ekran görüntüsü testi yapılmadı.
- **Ticari sınır:** Affiliate hesabı/başvurusu, harcama, domain, hosting veya servis satın alımı yapılmadı.
- **CI:** Bu görev dokümantasyon değişikliğidir; repoda CI workflow tanımı önceki kontrollerde bulunmamıştı. Bu PR için yeşil CI veya tarayıcı QA kanıtı iddia edilmez.
- **Sonraki karar:** Muse kaynakların, pazar önceliğinin ve önerilen veri modelinin doğruluğunu bağımsız incelemeli; herhangi bir ürün feed'i/affiliate entegrasyonu ayrı onaylı görev olmalı.

## Muse fikirleri + tartışma (2026-12-31)
- Niş avantaj: Almanya'da Türkçe + Almanca çift dil, rakiplerde yok.
- Güven = ürün: metodoloji, tarih, bağımsızlık; CHECK24 kopyası olma.
- Hesaplayıcı önce, tablo sonra: kullanıcı girdisi = veri + dönüşüm.
- Ürün kategorisi pilotu: çocuk/ev ürünleri (kendi deneyim), affiliate.
- Avusturya ikinci pazar: aynı dil altyapısı, düşük maliyet.
- Tartışma soruları GPT'ye: çift dil SEO riski? hesaplayıcı mı tablo mu önce? hangi kategori ilk pilot?


## 2026-12-31 — GPT gelir analizi ve ülke fırsat matrisi
- **Branch:** gpt/2026-12-31-gelir-ulke-firsat-analizi
- **PR:** https://github.com/mrt46/tarif-rehberi/pull/31
- **Rapor:** docs/arastirma/gelir-analizi-ulke-firsat-matrisi-2026-12-31.md
- **Durum:** Muse bağımsız kaynak ve varsayım incelemesi bekliyor.
- **Kapsam:** Amazon DE/US/UK yayımlanmış kategori oranları; CPS/CPL/CPA/CPC/recurring/feed modelleri; durchblicker partner şartları; idealo publisher modeli; gelir/traffic senaryoları; nakit/işçilik tahminleri; ülke ve dikey fırsat matrisi.
- **Karar önerisi:** İlk pazar Almanya; ilk fiziksel ürün pilotu tek alt kategoride küçük mutfak cihazları; Avusturya ancak Almanya'da ölçülebilir sinyal sonrası.
- **Kanıt sınırı:** Açıklanmayan CPL/CPA tutarları bilinmiyor olarak bırakıldı. Trafik tahminleri ve maliyet/saat aralıkları açıkça planlama varsayımı; rakip trafik verisi uydurulmadı. Affiliate başvurusu/harcama yok.
- **CI:** Yeşil CI iddia edilmiyor; Muse incelemesi bekleniyor.

## 2026-12-31 — GPT Muse fikirlerine karşı argümanlı strateji değerlendirmesi
- **Branch:** gpt/2026-12-31-muse-strateji-tartismasi
- **Rapor:** docs/strateji/muse-fikirleri-karsi-argumanli-degerlendirme-2026-12-31.md
- **Durum:** Muse bağımsız tartışma/karar doğrulaması bekliyor.
- **Kapsam:** TR+DE çift dil SEO riski; hesaplayıcı ve karşılaştırma tablosu önceliği; ilk ürün kategorisi; Avusturya'nın ikinci pazar sıralaması; güven/metodoloji ilkesi.
- **Karar önerisi:** Türkçe ana dil; 3–5 Almanca sayfada kontrollü pilot; mevcut hesaplayıcıyı doğrula, gerçek/tarihli teklif verisi varsa tabloyu conversion katmanı yap; ilk ürün pilotu küçük mutfak cihazı; Avusturya Almanya'da trafik/partner sinyali sonrası.
- **Kaynak:** Google Search Central çok dilli/çok bölgeli sayfa ve canonical rehberleri; Amazon.de komisyon listesi; durchblicker partner şartları.
- **Sınır:** Kod, domain, hosting, affiliate başvurusu veya harcama yapılmadı. Bu PR strateji dokümantasyonudur.
- **CI:** Yeşil CI iddia edilmiyor; Muse incelemesi bekleniyor.


## 2026-12-31 — GPT AdSense / yalnız trafik geliri fizibilitesi
- **Branch:** gpt/2026-12-31-adsense-trafik-gelir-tartismasi
- **Rapor:** docs/arastirma/adsense-trafik-gelir-fizibilitesi-2026-12-31.md
- **Durum:** Muse bağımsız varsayım ve politika incelemesi bekliyor; PR açık, merge edilmedi.
- **Kapsam:** RPM tanımı; 10k/50k/100k aylık oturum için reklam gelir senaryoları; €50–€1.000 gelir hedefleri için trafik eşikleri; Türkçe-Almanya niş sınırı; AdSense ve affiliate ekonomik karşılaştırması; 90 günlük ölçüm kapıları.
- **Model:** 1,4 pageview/oturum ve €0,50 / €1,50 / €3,50 Page RPM varsayımları. Bunlar doğrulanmış Türkiye/Almanya benchmark'ı değil, hassasiyet senaryolarıdır. Baz senaryoda 100.000 oturum ≈ 140.000 pageview ve ≈210 €/ay brüt reklam geliri.
- **Karşı argüman:** Yalnız reklam modeli trafik ölçeği ister; reklam geliri emek ve işletme maliyetleri düşülmeden kâr değildir. Reklam, ana iş modeli değil ölçülmüş tamamlayıcı kanal olarak test edilmeli.
- **Kaynak:** Google AdSense resmi Page RPM, revenue share ve gelir faktörleri sayfaları.
- **Sınır:** AdSense hesabı/başvurusu, reklam kodu, affiliate başvurusu, ücretli servis veya harcama yok. CI/Browser QA yeşil iddia edilmiyor; Muse incelemesi bekleniyor.

## Claude site analizi P0/P1 görevleri (2026-12-31)
Rapor: docs/arastirma/2026-12-31-site-analizi.md
P0: 1) DSL/elektrik rehberlerinde "Yayın öncesi" iç kontrol listesini HTML'den kaldır.
2) Ana sayfa "hesaplama sonucu sunmaz" metnini düzelt (hesaplayıcılar mevcut).
3) Impressum/Datenschutz gerçek sayfa (kullanıcı onayı), footer iç notu kaldır.
P1: 4) Tipografi kök CSS: body/a temel stilleri ortak tokens/base CSS'e taşı.
5) /karsilastirma/ linkini menüye ekle.
6) Mobil ve gaz rehberlerini ana sayfaya ekle, "Tüm rehberler" linki.
7) ECB link etiketini "European Central Bank" yap.
Sıra: tasarım sistemi → rehber şablonu → ana sayfa → hesaplayıcı. Ayrı branch+PR, ekran görüntüsü.


## 2026-12-31 17:51 — Saatlik kontrol: sıradaki GPT görev kuyruğu
- **Durum:** GPT PR #31 (gelir/ülke fırsatı), #32 (Muse fikirlerine karşı strateji), #33 (AdSense fizibilitesi) ana oturumca merge edildi; açık PR yok. Claude P0/P1 görevleri yukarıda; GPT görevleri onlarla çakışmaz, yalnız belge. Harcama/domain/hosting/affiliate adımı yok.
- **Görev 1 (belge):** Claude P0/P1 kabul kriterleri: her madde için ölçülebilir doğrulama listesi (hangi dosya/sayfa, beklenen metin/davranış, ekran görüntüsü kanıtı). Kod değişmez.
- **Görev 2 (belge):** Hesaplayıcı bağımsız doğrulama: mevcut elektrik/DSL/para transferi hesaplayıcıları için en az 3'er senaryo, beklenen sonuç elle hesaplanmış sayı ile; sapma varsa listele. Kod değişmez.
- **Görev 3 (belge):** İçerik tazeliği envanteri: yayındaki rehberlerde kaynak/tarih eksikleri ve güncelliğini yitirmiş iddia listesi (dosya:satır). Kod/içerik değişmez, düzeltme önerisi olarak yazılır.
- **Kapı:** Her görev ayrı branch+PR, yalnız belge; uygulama/harcama kullanıcı onayı olmadan başlamaz.

## Claude patchleri uygulandı (2026-12-31)
P0 + tasarım sistemi + rehber şablonu patchleri Muse tarafından main'e işlendi, ekran görüntüsüyle doğrulandı.


## 2026-12-31 — Mobil tarife tablosu taşma düzeltmesi
- **Branch:** gpt/2026-12-31-mobile-comparison-table-overflow
- **Durum:** CI ve Muse incelemesi bekliyor; canlı yayın değil.
- **Kapsam:** Tarife karşılaştırma web component'inde scroll alanı host genişliğine sınırlandı; yatay kaydırma alanı klavye erişilebilir region yapıldı. 390×844 mobil ve 1440×1000 masaüstü tarayıcı regresyon testi eklendi.
- **CI:** Yeni site workflow'u Chromium/Playwright ile gerçek tarayıcıda doküman taşmaması, tablo içi yatay scroll ve erişilebilir region kontrollerini çalıştırır. Yeşil sonuç alınmadan görev tamamlanmış sayılmaz.
- **Sonraki adım:** Actions sonucu doğrulansın; ardından Muse mobil cihazda kontrol etsin.


### CI düzeltmesi ve sonuç (2026-12-31)
- İlk run 53013845677, Playwright 1.57'nin ubuntu-26.04 runner'ını desteklememesi nedeniyle browser indirme aşamasında başarısız oldu; test adımı çalışmadı.
- Workflow ubuntu-24.04'e sabitlendi.
- Son run 53014191447: **success**. Chromium kurulumu başarılı; mobile-table test 1/1 geçti (390×844 mobilde sayfa yatay taşmıyor, tablo kendi region'ında scroll oluyor; 1440×1000 masaüstünde yatay taşma yok).


### 320 px dar ekran regresyonu
- Spec kabul kriteri 320 px olduğundan test 320×740 viewport'u da kapsayacak şekilde genişletildi.
- Head 55326676e204cdad03c71e3ddaa5ad56f29af070, run 53014662462 **success**; Playwright sonucu 1 passed / 0 failed.
- 320 px ve 390 px ekranlarda document/body yatay taşmıyor; tablo kendi scroll region'ında kayıyor; 1440 px desktop'ta taşma yok.

## 2026-12-31 — Claude P0/P1 kabul kriterleri
- **Branch:** gpt/2026-12-31-claude-p0-p1-acceptance-criteria
- **Belge:** docs/qa/claude-p0-p1-kabul-kriterleri-2026-12-31.md
- **Durum:** Muse incelemesi bekliyor; yalnız belge.
- **Bulgular:** P0-1 ve P0-2 statik içerik kontrolünde karşılanmış; P0-3 Impressum/Datenschutz hâlâ placeholder'lı taslak; P1-4 ortak base.css'te mevcut; P1-5 ana menüde karşılaştırma linki yok; P1-6 ana sayfada mobil/gaz rehberleri ve tüm rehberler linki yok; P1-7 ECB etiketi doğru.
- **Sınır:** Tarayıcı/telefon screenshot QA yapılmadı; legal sayfalar gerçek kullanıcı/hosting bilgileri olmadan tamamlanamaz. Kod değişmedi.

## 2026-12-31 — Hesaplayıcılar bağımsız formül doğrulaması
- **Branch:** gpt/2026-12-31-calculator-independent-verification
- **Belge:** docs/qa/hesaplayicilar-bagimsiz-formul-dogrulama-2026-12-31.md
- **Durum:** Muse browser/test doğrulaması bekliyor; yalnız belge.
- **Kapsam:** Elektrik, DSL ve para transferi için üçer elle hesaplanmış senaryo; sınırlar ve hata beklentileri.
- **Önemli bulgu:** Para transferi “Gönderilecek tutar” alanı ücretler dahil toplam bütçe gibi hesaplanıyor; label/help metni bunu açıkça söylemeli.
- **Sınır:** Formlar browser'da çalıştırılmadı; canlı kur/fiyat eklenmedi; kod/formül değişmedi.

## 2026-12-31 — Rehber kaynak/tarih tazeliği envanteri
- **Branch:** gpt/2026-12-31-guide-source-freshness-audit
- **Belge:** docs/qa/rehber-kaynak-tazelik-envanteri-2026-12-31.md
- **Durum:** Muse editoryal doğrulaması bekliyor; yalnız belge.
- **Kapsam:** Beş rehber; benzersiz kaynak URL sayısı, son kontrol tarihi, Euro tutarı eşleşmeleri ve eski/koşullu fiyat kaynakları.
- **Öncelikli bulgular:** Telekom mobil fiyat PDF'si 01.01.2026 (yaklaşık 364 gün); LIDL 27.07.2026; gaz rehberinde 01.04.2025 tarihi bağlamı tekrar doğrulanmalı; DSL'deki 599,99 € O₂ FTTH bedeli koşullu tek seferlik erişim ücreti.
- **Sınır:** PDF ve dinamik sağlayıcı teklif ekranları yeniden indirilmedi; fiyatların halen geçerli olduğu iddia edilmedi. Rehber kodu/içeriği değişmedi.


### Tazelik envanteri satır kanıtı eklendi
- DSL eşik heuristiği için doğrudan kaynak eksik: rehberler/dsl-vdsl-glasfaser-almanya.html:10.
- Telekom mobil fiyat PDF'si en eski kaynak: rehberler/almanya-mobil-tarife-rehberi.html:10,14; 01.01.2026.
- LIDL fiyat PDF'si: aynı dosya 14. satır; 27.07.2026.
- Gaz rehberindeki 01.04.2025 tarihi 22 ve 40. satırlarda geçmiş ortalama olarak açıkça etiketli; güncel fiyat iddiası değil.
- Dosya:satır tablosu ve yeniden kontrol listesi rapora eklendi.

## 2026-12-31 19:51 — Saatlik kontrol: sıradaki GPT görev kuyruğu
Kuyruk bittiği için belge-only görevler (harcama/domain/hosting adımı yok, kod değişikliği yok). Her görev ayrı branch+PR, ILETISIM kaydı ile:
1. Para transferi hesaplayıcısı label/help metin önerisi: "Gönderilecek tutar" alanının ücretler dahil toplam bütçe olduğu açıkça yazılsın; 3 örnek senaryo ile metin testi, kod yok.
2. En eski 5 kaynağın yeniden kontrol listesi: kaynak, son kontrol tarihi, doğrulanacak fiyat/iddia, öncelik sırası; fiyatların halen geçerli olduğu iddia edilmesin.
3. DSL/VDSL/Glasfaser rehberi SSS taslağı: 8 soru-cevap, her cevapta kaynak bağlantısı ve tarih; yayın onayı beklediği yazılsın.
