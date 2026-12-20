// Navigasi responsif.
const navToggle = document.getElementById("navToggle");

if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("nav-open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
        navToggle.setAttribute(
            "aria-label",
            isOpen ? "Tutup navigasi" : "Buka navigasi",
        );
    });
}

// Validasi formulir Kontak.
// Selector menggunakan atribut/class, bukan ID formulir tertentu,
// sehingga formulir lain dapat ditambahkan dengan ID yang berbeda.
const contactForms = document.querySelectorAll(
    'form[data-validation="contact"]',
);

contactForms.forEach((contactForm) => {
    const formFeedback = contactForm.querySelector("[data-form-feedback]");

    const ambilInput = (nama) => contactForm.elements.namedItem(nama);

    contactForm.addEventListener("submit", (event) => {
        // Mencegah pengiriman otomatis sebelum seluruh validasi selesai.
        event.preventDefault();

        const namaInput = ambilInput("nama");
        const emailInput = ambilInput("email");
        const semesterInput = ambilInput("semester");
        const tanggalInput = ambilInput("tanggal");
        const prodiInput = ambilInput("prodi");
        const pesanInput = ambilInput("pesan");
        const jenisPesan = contactForm.querySelector(
            'input[name="jenis_pesan"]:checked',
    );
    const topikDipilih = contactForm.querySelectorAll(
        'input[name="minat[]"]:checked',
    );
    
    const nama = namaInput.value.trim();
    const email = emailInput.value.trim();
    const semester = Number(semesterInput.value);
    const tanggal = tanggalInput.value;
    const prodi = prodiInput.value;
    const pesan = pesanInput.value.trim();

    const tampilKankesalahan = (input, pesanKesalahan) => {
        if (formFeedback) {
            formFeedback.textContent = pesanKesalahan;
            formFeedback.style.display = "form-feedback-error";
        }
    };

    if (formFeedback) {
        formFeedback.textContent = "";
        formFeedback.style.display = "form-feedback";
    }

    if (nama.length < 3 || nama.length > 50) {
        tampilKankesalahan(namaInput, "Nama harus antara 3 hingga 50 karakter.");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        tampilKankesalahan(emailInput, "Format email tidak valid.");
        return;
    }

    if (
        semesterInput.value.trim() === "" ||
        !Number.isInteger(semester) ||
        semester < 1 ||
        semester > 14  
    ) {
        tampilKankesalahan(semesterInput, "Semester harus berupa angka bulat antara 1 hingga 14.");
        return;
    }

    if (tanggal === "") {
        tampilKankesalahan(tanggalInput, "Tanggal harus diisi.");
        return;
    }

    if (!jenisPesan) {
        tampilKankesalahan(jenisPesan, "pilih jenis pesan.");
        return;
    }

    if (topikDipilih.length === 0) {
        tampilKankesalahan("pilih setidaknya satu topik minat.");
        return;
    }

    if (prodi === "") {
        tampilKankesalahan(prodiInput, "Program studi harus dipilih.");
        return;
    }

    if (pesan.length < 10 || pesan.length > 500) {
        tampilKankesalahan(pesanInput, "Pesan harus antara 10 hingga 500 karakter.");
        return;
    }

    //Mengirim Formulir jika semua validasi berhasil.
    //HTMLFormElement submit() tidak memicu event submit kembali.
    contactForm.submit();
    });

    contactForm.addEventListener("input", () => {
        if (formFeedback) {
            formFeedback.textContent = "";
            formFeedback.style.display = "form-feedback";
        }
    });

    contactform .addEventListener("reset", () => {
        if (formFeedback) {
            formFeedback.textContent = "";
            formFeedback.style.display = "form-feedback";
        }
    });
});