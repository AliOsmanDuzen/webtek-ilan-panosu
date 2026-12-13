// form.js: başvuru formu gönderilince sayfanın yenilenmesini engeller.

const form = document.getElementById("basvuru");
const ileti = document.getElementById("basvuru-ileti");

form.addEventListener("submit", (olay) => {
    olay.preventDefault();
    ileti.textContent = "Başvurunuz alındı.";
    form.reset();
});