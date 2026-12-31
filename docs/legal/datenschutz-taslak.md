# Datenschutzerklärung — taslak (yayına hazır değildir)

**Durum:** Mevcut depo kodunun sınırlı incelemesine dayanan taslak. Hosting sağlayıcısı, log politikası, yayıncı kimliği, gerçek üçüncü taraf servisler ve iş modeli doğrulanmadan yayımlanamaz. Köşeli parantezli alanlar tamamlanmalı; veri akışı hukuk/IT danışmanı ile doğrulanmalıdır.

**Son taslak kontrolü:** 31.12.2026

## 1. Verantwortlicher (Veri sorumlusu)

Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO):

- Ad/unvan: **[TAM HUKUKİ AD / ŞİRKET]**
- Adres: **[TAM POSTA ADRESİ]**
- E-posta: **[VERİ KORUMA İLETİŞİM E-POSTASI]**
- Telefon: **[VARSA]**
- Datenschutzbeauftragte/r: **[VARSA / YASAL OLARAK GEREKİYORSA AD VE İLETİŞİM]**

Veri sorumlusu ve varsa veri koruma görevlisi bilgileri tahmin edilmemelidir.

## 2. Website-Aufruf und Server-Logfiles

Web sitesine erişimde hosting altyapısı, teknik işletim ve güvenlik amacıyla sunucu erişim kayıtları (ör. IP adresi, tarih/saat, istenen URL, HTTP durumu, tarayıcı/işletim sistemi bilgisi, referrer) işleyebilir.

**Yayın öncesi doldurulacak bilgiler:**
- Hosting sağlayıcısı ve sunucu konumu: **[SAĞLAYICI / ÜLKE / ALT İŞLEYENLER]**
- Hangi log alanlarının tutulduğu: **[HOSTING SÖZLEŞMESİNE GÖRE]**
- Saklama süresi ve silme politikası: **[DOĞRULANMIŞ SÜRE]**
- Veri işleme sözleşmesi (Art. 28 DSGVO) / alt işleyenler: **[VARSA VE GEREKİYORSA]**
- Üçüncü ülkeye aktarım ve güvence: **[VARSA, ÜLKE VE HUKUKİ MEKANİZMA]**

Olası hukuki dayanak, web hizmetinin güvenli ve istikrarlı sunulmasına yönelik meşru menfaat kapsamında DSGVO Art. 6(1)(f) olabilir. Nihai hukuki dayanak ve dengeleme değerlendirmesi gerçek hosting ve log yapılandırmasına göre belirlenmelidir.

## 3. Rechner und Formulare (hesaplayıcılar)

Depodaki mevcut hesaplayıcı kodu şu şekilde tasarlanmıştır:
- Elektrik maliyeti, DSL hız ihtiyacı ve para transferi hesapları tarayıcıda JavaScript ile yapılır.
- Kullanıcının girdiği kWh, fiyat, hız, gönderim ücreti ve kur değerleri hesaplama için sayfa üzerinde işlenir.
- Mevcut uygulama kodunda bu girdileri sunucuya gönderen bir API çağrısı, form gönderimi, localStorage veya cookie kullanımı bulunmamaktadır.
- Sonuçlar kullanıcı tarafından sayfadan ayrıldığında kalıcı olarak saklanmaz (tarayıcı/işletim sistemi önbelleği ve hosting logları ayrı konudur).

**Bu açıklama yalnız incelenen mevcut kod sürümü için geçerlidir.** Sonradan analitik, backend, hesap kaydı, form, çerez, üçüncü taraf widget veya reklam teknolojisi eklenirse bu bölüm ve veri envanteri güncellenmelidir.

## 4. Cookies und Endgerätezugriff

Mevcut statik sayfa ve hesaplayıcı kaynak kodunda birinci taraf cookie veya localStorage kullanımına rastlanmamıştır. Ancak hosting, güvenlik katmanı, CDN, gömülü içerik veya ileride eklenecek araçlar ayrıca kontrol edilmelidir.

TDDDG § 25 kapsamında son kullanıcı cihazında bilgi saklama veya cihazda saklı bilgilere erişim, kural olarak açık ve kapsamlı bilgilendirme ve geçerli onay gerektirir; yalnız kanundaki istisnalar uygulanabilir. Gereksiz analitik/reklam çerezleri varsa bunlar onay alınmadan çalıştırılmamalıdır. Bir onay banner'ı yalnız gerçekten onay gerektiren teknoloji kullanılıyorsa ve doğru şekilde uygulanıyorsa eklenmelidir.

**Yayın öncesi:** Hosting/CDN, güvenlik, consent, analytics ve affiliate script'leri taranmalı; kullanılan her teknoloji burada listelenmelidir.

## 5. Kontaktaufnahme per E-Mail (e-posta ile iletişim)

Kullanıcı bize e-posta gönderirse mesaj içeriği, gönderenin iletişim bilgileri ve iletişim sürecinde gerekli metadata talebi yanıtlamak ve olası takip soruları için işlenebilir.

- Amaç: gelen talebi yanıtlamak ve iletişimi yürütmek.
- Olası hukuki dayanak: DSGVO Art. 6(1)(b) (sözleşme/ön sözleşme talebiyle ilgiliyse) veya Art. 6(1)(f) (genel iletişim talebini yanıtlamak için meşru menfaat); somut talebe göre seçilmelidir.
- Saklama: **[E-POSTA SİSTEMİ, SİLME VE YASAL SAKLAMA POLİTİKASI]**.

Sitede şu anda bir iletişim formu bulunmuyorsa, form yoluyla veri toplandığı izlenimi verilmemelidir.

## 6. Externe Links (harici bağlantılar)

Sayfalardaki Bundesnetzagentur, Verbraucherzentrale, sağlayıcılar veya diğer harici sitelere giden bağlantılar, kullanıcı tıkladığında ilgili üçüncü tarafın web sitesine yönlendirir. Bağlantı verilmesi, üçüncü tarafın veri işleme faaliyetlerini bizim kontrol ettiğimiz anlamına gelmez. Hedef sitenin kendi gizlilik açıklaması geçerlidir.

Dış sayfaya geçmeden önce URL ve sağlayıcıyı kontrol edin. İleride video, harita, sosyal medya, font veya başka gömülü içerik eklenirse, bunların veri aktarımı ve gerekiyorsa onay akışı ayrıca açıklanmalıdır.

## 7. Affiliate-Links und Werbung (yalnız uygulanıyorsa)

Sitede affiliate bağlantısı kullanılırsa, bağlantı tıklaması veya sonraki satın alma sağlayıcı/affiliate ağı tarafından izlenebilir; çerez veya benzeri tanımlayıcılar kullanılabilir. **[AĞ/SAĞLAYICI ADI, AKTARILAN VERİLER, AMAÇ, HUKUKİ DAYANAK, SAKLAMA, ÜÇÜNCÜ ÜLKE AKTARIMI VE ONAY GEREKSİNİMİ]** doldurulmalıdır.

Affiliate anlaşması yoksa bu bölüm yayımlanacak sürümden çıkarılmalıdır. Reklam ilişkisi bağlantı yanında ayrıca görünür biçimde “Werbung” olarak işaretlenmelidir. Affiliate ağının veri sorumlusu/işleyen rolü sözleşmeye göre belirlenmelidir.

## 8. Empfänger und Drittlandübermittlung

Veriler yalnız gerekli olduğu ölçüde şu alıcı kategorilerine aktarılabilir:
- Hosting/teknik hizmet sağlayıcısı ve alt işleyenleri: **[İSİM VE ROL]**
- E-posta sağlayıcısı: **[YALNIZ KULLANILIYORSA]**
- Analitik/affiliate/ödeme veya diğer üçüncü taraflar: **[YALNIZ GERÇEKTEN KULLANILIYORSA]**

AB/AEA dışına aktarım varsa ülke, alıcı, yeterlilik kararı veya uygun güvence (ör. standart sözleşme maddeleri) ve bu güvencenin nasıl edinileceği belirtilmelidir. Üçüncü ülke aktarımı yoksa bunu hosting/alt işleyen sözleşmeleriyle doğrulayın.

## 9. Speicherdauer

Kişisel veriler, toplandıkları amaç için gerekli süre boyunca saklanır; yasal saklama yükümlülüğü veya hukuki talep savunması gibi başka bir geçerli neden varsa ilgili süre uygulanır.

**Yayın öncesi gerçek süreler girilmeli:**
- Sunucu logları: **[SÜRE]**
- E-posta/iletişim kayıtları: **[SÜRE VE KRİTER]**
- Onay kayıtları (varsa): **[SÜRE]**
- Affiliate/analitik kayıtları (varsa): **[SÜRE]**

Süreler bilinmiyorsa tahmin edilmemeli; hosting ve servis sağlayıcı sözleşmelerinden doğrulanmalıdır.

## 10. Rechte betroffener Personen

DSGVO koşulları ve istisnaları kapsamında ilgili kişiler şu haklara sahip olabilir:
- Art. 15: kişisel verilere erişim.
- Art. 16: yanlış verilerin düzeltilmesi.
- Art. 17: silme.
- Art. 18: işlemenin kısıtlanması.
- Art. 20: veri taşınabilirliği (uygulanabildiği ölçüde).
- Art. 21: meşru menfaate dayalı işlemeye itiraz.
- Art. 7(3): onaya dayalı işlemeyi her zaman ileriye dönük geri çekme.
- Art. 77: yetkili veri koruma denetim makamına şikâyet.

Hak talebi için **[VERİ KORUMA E-POSTASI]** adresine başvurabilirsiniz. Kimlik doğrulaması gerektiğinde yalnız talebi güvenli biçimde işlemek için gerekli bilgi istenir.

## 11. Beschwerderecht bei einer Aufsichtsbehörde

Kişisel veri işlenmesinin hukuka aykırı olduğunu düşünüyorsanız, özellikle mutat ikamet yerinizin, iş yerinizin veya iddia edilen ihlalin bulunduğu yerde yetkili veri koruma denetim makamına şikâyette bulunabilirsiniz.

Yayıncı Almanya'da ise yetkili makam, yayıncının bulunduğu federal eyalet ve faaliyet türüne göre belirlenmelidir:
**[YETKİLİ LANDESDATENSCHUTZBEHÖRDE ADI VE WEB ADRESİ]**.

## 12. Änderungen dieser Datenschutzerklärung

Teknik altyapı, hosting, kullanılan servisler, veri işleme amaçları veya mevzuat değişirse bu açıklama güncellenir. Güncelleme tarihi yalnız metinde anlamlı değişiklik yapıldığında değiştirilir.

**Son güncelleme:** [YAYIN ÖNCESİ GERÇEK TARİH]

---

## Yayın öncesi veri envanteri ve kontrol listesi

- [ ] Veri sorumlusu adı, adresi ve iletişim bilgisi dolduruldu.
- [ ] Hosting şirketi, sunucu ülkesi, alt işleyenler ve log alanları doğrulandı.
- [ ] Hosting DPA / Art. 28 sözleşmesi gerektiği yerde imzalandı.
- [ ] Server log saklama süresi ve silme yöntemi belirlendi.
- [ ] Site, tarayıcı depolaması, cookie, CDN, analytics, font ve script taramasından geçirildi.
- [ ] Hesaplayıcıların client-side çalışma iddiası son commit üzerinde doğrulandı.
- [ ] E-posta/form/affiliate/analytics/embedded media varsa veri akışı belgelendi.
- [ ] Üçüncü ülke aktarımları ve uygun güvenceler doğrulandı.
- [ ] Saklama süreleri gerçek servis yapılandırmasıyla eşleştirildi.
- [ ] Yetkili veri koruma makamı belirlendi.
- [ ] DSGVO Art. 13 gereklilikleri kontrol edildi.
- [ ] TDDDG §25 kapsamında consent gerektiren erişimler değerlendirildi.
- [ ] Hukuk danışmanı son metni ve gerçek teknik kurulumu kontrol etti.

## Resmi kaynaklar

Kaynak kontrol tarihi: **31.12.2026**.

1. [EUR-Lex — Regulation (EU) 2016/679 (GDPR), özellikle Articles 5–6, 12–14, 15–22, 28, 44–49, 77](https://eur-lex.europa.eu/legal-content/EN-DE/TXT/?uri=CELEX%3A32016R0679)
2. [European Commission — Data protection obligations for businesses](https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/obligations_en)
3. [Gesetze im Internet — § 25 TDDDG](https://www.gesetze-im-internet.de/ttdsg/__25.html)
4. [Landesbeauftragte für den Datenschutz Rheinland-Pfalz — Cookies und Einwilligungsbanner](https://www.datenschutz.rlp.de/themen/cookies-und-einwilligungsbanner)
5. [Gesetze im Internet — § 5 DDG](https://www.gesetze-im-internet.de/ddg/__5.html)

---

**Önemli:** Bu metin bir hukuki belge veya uyumluluk garantisi değildir. Gerçek yayıncı, hosting, log, cookie, analytics, affiliate ve üçüncü taraf veri akışı bilinmeden eksiksiz Datenschutzerklärung hazırlanamaz.
