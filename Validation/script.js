function validasiForm() {
    // Ambil nilai
    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const jam = document.getElementById("jam").value.trim();
    const tujuan = document.getElementById("tujuan").value.trim();
    const jumlah = document.getElementById("jumlah").value.trim();

    // Reset error
    document.querySelectorAll(".error").forEach(e => e.innerHTML = "");
    document.querySelectorAll("input, select").forEach(f => f.classList.remove("error-field"));

    let valid = true;

    // Validasi Nama
    if (nama === "") {
        document.getElementById("errNama").innerHTML = "Nama wajib diisi";
        document.getElementById("nama").classList.add("error-field");
        valid = false;
    } else if (nama.length > 30) {
        document.getElementById("errNama").innerHTML = "Maksimal 30 karakter";
        document.getElementById("nama").classList.add("error-field");
        valid = false;
    }

    // Validasi Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        document.getElementById("errEmail").innerHTML = "Email wajib diisi";
        document.getElementById("email").classList.add("error-field");
        valid = false;
    } else if (!emailPattern.test(email)) {
        document.getElementById("errEmail").innerHTML = "Format email tidak valid";
        document.getElementById("email").classList.add("error-field");
        valid = false;
    }

    // Validasi Jam Keberangkatan (00.00 - 23.59)
    const jamPattern = /^([01]\d|2[0-3])\.[0-5]\d$/;
    if (jam === "") {
        document.getElementById("errJam").innerHTML = "Jam wajib diisi";
        document.getElementById("jam").classList.add("error-field");
        valid = false;
    } else if (!jamPattern.test(jam)) {
        document.getElementById("errJam").innerHTML = "Format jam tidak valid";
        document.getElementById("jam").classList.add("error-field");
        valid = false;
    }

    // Validasi Tujuan
    if (tujuan === "") {
        document.getElementById("errTujuan").innerHTML = "Tujuan wajib diisi";
        document.getElementById("tujuan").classList.add("error-field");
        valid = false;
    }

    // Validasi Jumlah Tiket
    const jumlahNum = parseInt(jumlah);
    if (jumlah === "") {
        document.getElementById("errJumlah").innerHTML = "Jumlah tiket wajib diisi";
        document.getElementById("jumlah").classList.add("error-field");
        valid = false;
    } else if (jumlahNum < 1 || jumlahNum > 10) {
        document.getElementById("errJumlah").innerHTML = "Jumlah harus 1–10";
        document.getElementById("jumlah").classList.add("error-field");
        valid = false;
    }

    // Jika valid tampilkan hasil
    if (valid) {
        document.getElementById("hasil").innerHTML = `
            <h3>Data Pemesanan:</h3>
            <p><b>Nama:</b> ${nama}</p>
            <p><b>Email:</b> ${email}</p>
            <p><b>Jam Keberangkatan:</b> ${jam}</p>
            <p><b>Tujuan:</b> ${tujuan}</p>
            <p><b>Jumlah Tiket:</b> ${jumlah}</p>
        `;
    } else {
        document.getElementById("hasil").innerHTML = "";
    }
}
