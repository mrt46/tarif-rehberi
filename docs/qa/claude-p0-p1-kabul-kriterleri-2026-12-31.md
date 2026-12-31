# Claude P0/P1 site patchleri — kabul kriterleri ve mevcut durum

**Tarih:** 2026-12-31  
**Tür:** Kabul kriterleri / salt-okuma doğrulama  
**Durum:** Muse incelemesi bekliyor. Kod değiştirilmedi.

## Kapsam doğrulaması

Main dalında şu dosyalar kontrol edildi: index.html, assets/base.css, components/tariff-comparison.js, karsilastirma/index.html, hesaplayicilar/index.html, beş rehber HTML'i (DSL/VDSL/Glasfaser, elektrik faturası, gaz faturası, mobil tarife, para transferi), rehberler/index.html ve Impressum/Datenschutz taslakları. Bu belge statik içerik kontrolüdür; tarayıcı/telefon screenshot'ı alınmadı.

## Kabul matrisi

| ID | Önceki P0/P1 isteği | Dosya / doğrulama | Mevcut durum | PASS ölçütü |
|---|---|---|---|---|
| P0-1 | DSL ve elektrik rehberindeki iç “Yayın öncesi” checklist'ini HTML'den kaldır | rehberler/dsl-vdsl-glasfaser-almanya.html; rehberler/elektrik-faturasi-nasil-okunur.html | İki sayfada da “Yayın öncesi” ifadesi bulunmadı. | Sayfa kaynak ve görünür içerikte yayıncıya yönelik iç checklist bulunmaz; tüketiciye yönelik açıklama kalır. |
| P0-2 | Ana sayfadaki “hesaplama sonucu sunmaz” iddiasını düzelt | index.html | Eski iddia bulunmadı; ana sayfada üç hesaplayıcı girişi var (satır 261, 266, 271). | Elektrik/DSL/transfer kartları doğru hedefe gider; her hesaplayıcı açılır ve girdilerle sonuç üretir. |
| P0-3 | Impressum/Datenschutz gerçek sayfa; footer'daki iç notu kaldır | docs/legal/impressum-taslak.md; docs/legal/datenschutz-taslak.md; index.html | Yalnız taslak Markdown dosyaları var. Impressum'da [TAM HUKUKİ AD], adres, e-posta vb. placeholder'lar; Datenschutz'ta hosting/log/üçüncü taraf/saklama placeholder'ları mevcut. index.html footer'ında bu sayfalara link yok. | Yayıncı ve hosting/işleme bilgileri gerçek verilerle tamamlanır; hukuk/IT kontrolü yapılır; gerçek Impressum ve Datenschutz sayfaları oluşturulur; her sayfadan doğrudan footer linki bulunur. Bu koşullar olmadan yayına çıkılmaz. |
| P1-4 | body/a temel stillerini ortak token/base CSS'e taşı | assets/base.css satır 5–6; index.html | body ve a temel stilleri base.css'te mevcut. | Ana sayfa ve tüm rehberler aynı base.css'i yükler; sayfa içi yinelenen global body/a tanımları kaldırılır; görsel regresyon onaylanır. |
| P1-5 | /karsilastirma/ linkini menüye ekle | index.html satır 148–163 (desktop/mobile nav) | Ana sayfa desktop ve mobile menüde karşılaştırma linki bulunmadı. | Desktop ve mobile menüde aynı etiket ve URL (karsilastirma/) görünür; 390px ve 1440px ekranlarda çalışır, klavye ile erişilir. |
| P1-6 | Mobil ve gaz rehberlerini ana sayfaya ekle, “Tüm rehberler” linki | index.html satır 200–218; rehberler/index.html | Ana sayfada yalnız DSL, elektrik ve para transferi rehber kartları var. Mobil ve gaz kartları yok; “Tüm rehberler” bağlantısı da yok. Rehberler indeksinde beş rehber bulunuyor. | Ana sayfada mobil ve gaz kartları eklenir; “Tüm rehberler” bağlantısı rehberler/ dizinine gider; bütün kartlar doğru hedefe gider. |
| P1-7 | ECB link etiketini “European Central Bank” yap | rehberler/almanyadan-turkiyeye-para-gonderme.html satır 34 | Etiket “European Central Bank — Euro foreign exchange reference rates”; tamam. | Erişilebilir bağlantı metni “European Central Bank” ifadesini içerir; referans kurun sağlayıcı işlem kuru olmadığı açıklaması korunur. |

## Ölçülebilir doğrulama planı

1. **İçerik testi:** P0-1 için iki rehberin HTML metninde “Yayın öncesi” ve yayıncıya dönük checklist kalıntısı araması.
2. **Ana sayfa link testi:** Desktop ve mobile nav'da /karsilastirma/; mobil/gaz rehber kartları ve “Tüm rehberler” bağlantısı için href hedeflerinin HTTP 200 dönmesi.
3. **Hesaplayıcı testi:** Elektrik, DSL ve transfer formu için ayrı test vektörleri; beklenen sayısal sonuçlar ve hata durumları.
4. **Legal yayın kapısı:** Gerçek sayfalar, footer linkleri, placeholder kalmaması, hosting/analytics/affiliate veri akışıyla tutarlılık ve hukuk incelemesi.
5. **Görsel kanıt:** 390×844 mobil ve 1440×1000 masaüstü; header/footer, rehber kartları, karşılaştırma linki ve yatay taşma kontrolü. Screenshot dosyaları PR artifact'ine eklenir.

## Öncelik ve blokaj

- **P0-3 hukuki/işletme verisi bekliyor:** yayıncı kimliği, adres, hosting, log, alt işleyenler ve gerçek veri akışı kullanıcı/işletme tarafından sağlanmadan doldurulamaz. Hukuki metin uydurulmaz.
- **P1-5 ve P1-6 tamamlanmamış görünüyor:** ayrı kod PR'ı gerekir; bu belge yalnız kabul kriteridir.
- P0-1, P0-2 ve P1-4/P1-7 statik içerik açısından mevcut durumda karşılanmış görünüyor; browser QA yapılmadı.

## Sınırlar

- Kod, içerik, legal sayfalar ve footer değiştirilmedi.
- Hosting, domain, yayın, harcama veya hukuki beyan yapılmadı.
- “Statik kontrol PASS” gerçek cihaz/browser PASS anlamına gelmez.
