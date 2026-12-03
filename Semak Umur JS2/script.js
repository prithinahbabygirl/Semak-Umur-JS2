
function semakKelayakan() {
    const umur = parseInt(document.getElementById('umur').value);
    const resultBox = document.getElementById('result-umur');

    if (isNaN(umur) || umur < 0) {
        resultBox.innerHTML = "Sila masukkan umur yang sah.";
        return;
    }

    if (umur >= 18) {
        resultBox.innerHTML = "Kategori: Dewasa";
    } else {
        resultBox.innerHTML = "Kategori: Remaja / Kanak-kanak";
    }
}


function kiraPesanan() {
    const kod = parseInt(document.getElementById('kod-menu').value);
    const kuantiti = parseInt(document.getElementById('kuantiti').value);
    const resultBox = document.getElementById('result-pesanan');

    let menuName = "";
    let harga = 0;

    if (kod === 1) {
        menuName = "Kopi Oyen";
        harga = 5;
    } else if (kod === 2) {
        menuName = "Kek Ikan";
        harga = 10;
    } else if (kod === 3) {
        menuName = "Susu Segar";
        harga = 4;
    } else {
        resultBox.innerHTML = "Kod menu tidak sah. Sila pilih 1 hingga 3.";
        return;
    }

    if (isNaN(kuantiti) || kuantiti < 1) {
        resultBox.innerHTML = "Sila masukkan kuantiti yang sah.";
        return;
    }

    let jumlah = harga * kuantiti;

    resultBox.innerHTML =
        "Pesanan anda: " + menuName + "<br>" +
        "Kuantiti: " + kuantiti + "<br>" +
        "Harga: RM" + jumlah.toFixed(2);
}


function kiraKubon() {
    const jumlahKupon = parseInt(document.getElementById('jumlah-kupon').value);
    const resultBox = document.getElementById('result-Kubon');

    if (isNaN(jumlahKupon) || jumlahKupon < 1 || jumlahKupon > 100) {
        resultBox.innerHTML = "Sila masukkan jumlah kupon antara 1 hingga 100.";
        return;
    }

    let output = "";

    for (let i = 1; i <= jumlahKupon; i++) {
        output += "Kupon Cabutan Bertuah " + i + "<br>";
    }

    resultBox.innerHTML = output;
}
