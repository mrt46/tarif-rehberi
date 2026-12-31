# Tarife karşılaştırma tablosu — bileşen spec

Tarih: 31.12.2026
Durum: uygulama ile birlikte Muse doğrulaması bekliyor.

## Amaç
İnternet/elektrik tekliflerini kaynaklı ve aynı koşullarda okunabilir şekilde karşılaştırmak. Bu bileşen fiyat üretmez; yalnızca doğrulanmış teklif verisini sunar.

## Veri sözleşmesi
Her teklif:
- provider: sağlayıcı adı
- technology: DSL/VDSL/FTTH/Kabel veya Strom gibi kategori
- downloadMbps / uploadMbps: internet teklifi için sayısal; ilgili olmayan kategoride null
- monthlyPrice: kampanya sonrası/normal brüt aylık ücret (EUR)
- promoMonthlyPrice + promoMonths: isteğe bağlı kampanya dönemi; ikisi birlikte gerekir
- setupFee: tek seferlik brüt ücret (EUR)
- contractMonths: minimum sözleşme süresi
- sourceDate: YYYY-MM-DD
- sourceUrl: resmi sağlayıcı fiyat listesi/teklif sayfası (HTTPS)
- affiliateUrl: isteğe bağlı sağlayıcıya yönlendirme URL'si (HTTPS)
- sponsored: gerçek ticari ilişki varsa true; görünür Werbung etiketi gerekir
- available: adres/koşul bazlı uygunluk doğrulandıysa true; aksi halde false/unknown.

## Davranış
- Arama: sağlayıcı adı veya teknoloji metni.
- Filtre: teknoloji/kategori ve normal aylık ücret üst sınırı.
- Sıralama: sağlayıcı adı, normal aylık ücret, download hızı, minimum süre. Default sağlayıcı adı; komisyon hiçbir sıralama alanına girmez.
- Kampanya fiyatı ve normal fiyat ayrı gösterilir; promo süresi görünür.
- Tek seferlik ücret ve sözleşme süresi her satırda.
- Kaynak tarihi ve resmi kaynak linki her satırda.
- Affiliate link varsa görünür “Werbung” etiketi ve rel='sponsored nofollow noopener'; kaynak linki ayrıca gösterilir.
- Uygunluk true/false/unknown olarak gösterilir; doğrulanmamış adres uygunluğu kesinmiş gibi sunulmaz.
- Fiyat/koşul kaynağı yoksa teklif bileşene alınmaz.
- Veri yoksa “Henüz kaynakla doğrulanmış teklif eklenmedi” boş durumu; demo fiyatı uydurulmaz.

## Güvenlik ve erişilebilirlik
- Kullanıcı verisi HTML olarak enjekte edilmez; textContent ile yazılır.
- URL yalnız HTTPS kabul edilir.
- Tablo başlıkları semantik; filtrelerin label'ları vardır; sonuç sayısı aria-live.
- Mobilde tablo yatay kaydırılabilir; küçük yazı veya kaybolan sütun yerine açık scroll alanı.
- Renk tek başına reklam/uygunluk anlamı taşımaz.

## Kabul kriterleri
1. Boş data ile anlaşılır empty state.
2. Sağlayıcı arama, teknoloji filtresi, aylık fiyat üst sınırı çalışır.
3. Dört sıralama modu ve normal fiyat üst sınırı filtresi çalışır; default sıralama komisyonla ilişkili değildir.
4. Promosyon/normal fiyat ve ay sayısı ayrı görünür.
5. Her satırda kaynak tarihi ve resmi kaynak linki.
6. Uygunluk alanı doğru durum metniyle görünür.
7. Affiliate linkinde görünür Werbung etiketi ve rel=sponsored.
8. Geçersiz fiyat/tarih/HTTP URL/uygunluk tipi içeren teklif reddedilir.
9. HTML injection metin olarak gösterilir, çalıştırılmaz.
10. Klavye ile tüm kontroller erişilebilir; 320 px mobilde tablo yatay kaydırılabilir.
11. Gerçek teklif yokken fiyat/sağlayıcı verisi gösterilmez.

## Uygulama sınırı
Vanilla custom element; framework bağımlılığı yok. Veri attribute/JSON ile verilir. Bu PR gerçek sağlayıcı teklifi veya affiliate link eklemez. Domain, hosting, API veya harcama gerektirmez.
