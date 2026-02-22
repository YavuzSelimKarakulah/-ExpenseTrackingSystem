// Global Değişkenler
let toplamHarcama = 0;
let gunSayisi = 0;

function bugunTarihi() {
    const today = new Date();
    return today.toLocaleDateString('tr-TR');
}

document.getElementById("current-date").innerText = bugunTarihi();

function baslat() {
    let inputGun = document.getElementById("dayCount").value;
    gunSayisi = Number(inputGun);

    if (gunSayisi <= 0 || isNaN(gunSayisi)) {
        alert("Lütfen geçerli bir gün sayısı giriniz!");
    } else {
        harcamaGir();
    }
}

function harcamaGir() {
    toplamHarcama = 0;
    for (let i = 1; i <= gunSayisi; i++) {
        let tutar = Number(prompt(i + ". gün harcamanız:"));
        if (tutar < 0 || isNaN(tutar)) {
            alert("Hatalı tutar! Tekrar giriniz.");
            i--;
        } else {
            toplamHarcama += tutar;
        }
    }
    sonuclariGoster();
}

function ortalamaHesapla() {
    return toplamHarcama / gunSayisi;
}

function limitKontrol(ortalama) {
    let durumElementi = document.getElementById("res-durum");
    if (ortalama > 500) {
        durumElementi.innerText = "⚠️ Çok Yüksek!";
        durumElementi.className = "badge bg-danger rounded-pill";
    } else {
        durumElementi.innerText = "✅ Normal";
        durumElementi.className = "badge bg-success rounded-pill";
    }
}

function sonuclariGoster() {
    let ortalama = ortalamaHesapla();
    document.getElementById("res-toplam").innerText = toplamHarcama + " TL";
    document.getElementById("res-ortalama").innerText = ortalama.toFixed(2) + " TL";
    limitKontrol(ortalama);
    document.getElementById("results").style.display = "block";
    document.getElementById("input-section").style.display = "none";
}