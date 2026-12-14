// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];

// Başvuracaklarım listesi: localStorage'da ilan id'lerinden oluşan bir dizi olarak saklanır.
const ANAHTAR = "basvuracaklarim";
let basvurulacaklar = JSON.parse(localStorage.getItem(ANAHTAR) ?? "[]");

// Listeyi localStorage'a yazar ve sayacı günceller.
function listeyiKaydet() {
  localStorage.setItem(ANAHTAR, JSON.stringify(basvurulacaklar));
  sayaciGuncelle();
}

// Başlığın yanındaki sayacı günceller.
function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${basvurulacaklar.length}`;
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

    const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugme.dataset.id = ilan.id;
  dugme.textContent = basvurulacaklar.includes(ilan.id) ? "Listemden çıkar" : "Listeme ekle";

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

// Seçili alana ve arama metnine uyan ilanları çizer.
function suz() {
  const secilenAlan = $("#alan").value;
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");

  const sonuc = ilanlar.filter((ilan) => {
    const alanUyuyor = secilenAlan === "" || ilan.alan === secilenAlan;
    const metin = (ilan.pozisyon + " " + ilan.firma).toLocaleLowerCase("tr");
    const aramaUyuyor = metin.includes(aranan);
    return alanUyuyor && aramaUyuyor;
  });

  ciz(sonuc);
}

// Süzgeç ya da arama değişince listeyi yeniden çiz.
$("#alan").addEventListener("change", suz);
$("#arama").addEventListener("input", suz);

// Kartlardaki "Listeme ekle / Listemden çıkar" düğmeleri (olay delegasyonu).
$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return;

  const id = Number(dugme.dataset.id);

  if (basvurulacaklar.includes(id)) {
    basvurulacaklar = basvurulacaklar.filter((x) => x !== id);
  } else {
    basvurulacaklar.push(id);
  }

  listeyiKaydet();
  dugme.textContent = basvurulacaklar.includes(id) ? "Listemden çıkar" : "Listeme ekle";
});

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);

    // TAMAMLAYIN 1: Yanıt başarılı değilse (örneğin 404) bir hata fırlatın.
    // Hata mesajında yanıtın durum kodu yazsın.
        if (!yanit.ok) {
      throw new Error("Sunucu yanıtı: " + yanit.status);
    }

    ilanlar = await yanit.json() ; // TAMAMLAYIN 2: Yanıtın gövdesini JSON olarak okuyun.

        suz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

sayaciGuncelle();
baslat();
