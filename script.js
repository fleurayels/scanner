function cekAngka() {

    let teks = document.getElementById("inputAngka").value;

    // pola angka ilmiah
    let pola = /^[+-]?(\d+(\.\d*)?|\.\d+)[eE][+-]?\d+$/;

    if (pola.test(teks)) {
        document.getElementById("hasil").innerHTML = "YES ✅";
        document.getElementById("hasil").style.color = "lime";
    } else {
        document.getElementById("hasil").innerHTML = "NO ❌";
        document.getElementById("hasil").style.color = "red";
    }
}

function about(){
    alert("Scientific Number Scanner\nNama: Michelia Sonambela\nKelas: Sistem Informasi B\nNIM: 241011060039");
}