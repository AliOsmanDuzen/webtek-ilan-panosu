# Staj ve İş İlanı Panosu

Ali Osman Düzen

Site: https://aliosmanduzen.github.io/webtek-ilan-panosu/

## Adımlar

- **Adım 0:** GitHub'da yeni bir depo oluşturup ilk `index.html` dosyasını yükledim, ardından depo ayarlarından GitHub Pages'i açarak siteyi internette yayına aldım.
- **Adım 1:** Sayfayı üst başlık ve menü, ilanlar ile başvuru kısımlarının yer aldığı ana içerik ve alt bilgi olarak böldüm; bu bölümler için `header`, `nav`, `main`, `section` ve `footer` etiketlerini kullandım.
- **Adım 2:** Formdaki boş bırakılamaz, e-posta, bağlantı ve telefon biçimi kuralları HTML tarafındaki `required`, `type` ve `pattern` özellikleriyle tarayıcı tarafından otomatik kontrol ediliyor. `form.js` ise form gönderildiğinde sayfanın yenilenmesini engelleyip ekrana "Başvurunuz alındı." yazdırıyor ve formu temizliyor.
- **Adım 3:** Renk tonum `36` ve sitedeki ana renk ile açık arka plan rengi `hsl` kullanılarak bu değerden üretiliyor. `--ton` sayısını değiştirdiğimde başlıklar, düğmeler ve kartlardaki tüm renkler tek yerden otomatik olarak değişti.
- **Adım 4:** Kartların telefonda tek sütun, geniş ekranda birden fazla sütun olmasını CSS Grid (`repeat(auto-fit, minmax(260px, 1fr))`) sağlıyor; ekran genişliğine göre sığan sütun sayısı kendiliğinden ayarlanıyor.
- **Adım 5:** İlanlar `ilanlar.json` dosyasından `fetch` ile alınıp sayfaya kart olarak basılıyor. `app.js` içindeki iki boşluğa yanıt başarılı değilse durum koduyla hata fırlatma ve gelen yanıtı JSON olarak okuma kodlarını yazdım, ayrıca JSON dosyasına iki yeni ilan ekledim.
- **Adım 6:** Süzgeç seçilen alanın ilanın alanıyla eşleşip eşleşmediğine, arama kutusu ise yazılan metnin pozisyon ya da firma adında geçip geçmediğine bakıyor; iki koşulu birden sağlayan ilanlar ekranda gösteriliyor.
- **Adım 7:** "Listeme ekle" düğmesine basınca ilanın id'si listeye ekleniyor (zaten varsa çıkarılıyor), düğmenin yazısı ve üstteki sayaç güncelleniyor. Bu liste tarayıcının `localStorage` hafızasında `basvuracaklarim` adıyla saklandığı için sayfa yenilense de kaybolmuyor.
- **Adım 8:** Veriyi `fetch` ile getiren fonksiyonu `veri.js` dosyasına taşıdım. `export` bu fonksiyonu dışarıdan kullanılabilir hâle getiriyor, `import` ise `app.js`'in bu fonksiyonu alıp kullanmasını sağlıyor.

## Yapay zekâ kullanımı

Bu ödevde Claude'dan yardım aldım. Git kurulumu ve ayarlarında, her adımın ne istediğinin açıklanmasında ve kodların yazılmasında kullandım. Kodları her adımda satır satır açıklamasını isteyerek ilerledim, anlamadığım yerleri tekrar sordum ve ne yaptıklarını anladıktan sonra dosyalara kendim ekledim. Her adımı Live Server'da ve yayındaki sitede kendim deneyip commit'ledim. Deneyin kutularındaki denemeleri DevTools'ta kendim yaptım; karşılaştığım hata mesajlarını da Claude ile birlikte yorumladım.