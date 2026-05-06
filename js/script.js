// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(e){
        e.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        const user = dataPengguna.find(u => u.email === email && u.password === password);

        if (user) {
            window.location.href = "dashboard.html";
        } else {
            alert("Login gagal!");
        }
    });
}

// LOGOUT
function logout() {
    alert("Logout berhasil!");
    window.location.href = "index.html";
}

// GREETING
const greeting = document.getElementById("greeting");

if (greeting) {
    const jam = new Date().getHours();
    greeting.innerText =
        jam < 12 ? "Selamat pagi 👋" :
        jam < 18 ? "Selamat siang ☀️" :
                   "Selamat malam 🌙";
}

// STOK
const grid = document.getElementById("gridStok");

if (grid) {
    dataBahanAjar.forEach(item => {
        grid.innerHTML += `
        <div class="card" onclick="keDetail('${item.kodeLokasi}')">
            <img src="${item.cover}">
            <h4>${item.namaBarang}</h4>
            <p>Stok: ${item.stok}</p>
        </div>
        `;
    });
}

// DETAIL
function keDetail(kode) {
    window.location.href = "detail.html?kode=" + kode;
}

// DETAIL PAGE
const detailBox = document.getElementById("detailBox");

if (detailBox) {
    const params = new URLSearchParams(window.location.search);
    const kode = params.get("kode");

    const barang = dataBahanAjar.find(b => b.kodeLokasi === kode);

    if (barang) {
        detailBox.innerHTML = `
        <div class="detail-card">
            <img src="${barang.cover}" class="detail-img">

            <div class="detail-item">
                <label>Kode Lokasi</label>
                <div>${barang.kodeLokasi}</div>
            </div>

            <div class="detail-item">
                <label>Kode Barang</label>
                <div>${barang.kodeBarang}</div>
            </div>

            <div class="detail-item">
                <label>Nama Barang</label>
                <div>${barang.namaBarang}</div>
            </div>

            <div class="detail-item">
                <label>Jenis Barang</label>
                <div>${barang.jenisBarang}</div>
            </div>

            <div class="detail-item">
                <label>Edisi</label>
                <div>${barang.edisi}</div>
            </div>

            <div class="detail-item">
                <label>Stok</label>
                <div>${barang.stok}</div>
            </div>
        </div>
        `;
    } else {
        detailBox.innerHTML = "Data tidak ditemukan";
    }
}

// TRACKING
const btn = document.getElementById("btnCari");

if (btn) {
    btn.addEventListener("click", function(){
        const no = document.getElementById("inputDO").value;
        const data = dataTracking[no];
        const result = document.getElementById("result");

        if (!data) {
            result.innerHTML = "Tidak ditemukan";
            return;
        }

        const barang = dataBahanAjar.find(b => b.kodeLokasi === data.paket);

        let timeline = "";
        data.perjalanan.forEach(p => {
            timeline += `
        <div class="timeline-item">
        <div class="timeline-time">${p.waktu}</div>
        <div class="timeline-text">${p.keterangan}</div>
         </div>
         `;
        });

        result.innerHTML = `
        <div class="tracking-card">
            <h3>${data.nama}</h3>
            ${barang ? `<img src="${barang.cover}" width="100">` : ""}
            <p>${data.status}</p>
            <div class="timeline">${timeline}</div>
        </div>
        `;
    });
}
