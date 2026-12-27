// File JavaScript utama untuk validasi formulir Pesan dan pembuka WhatsApp

// Nomor WhatsApp tujuan pengiriman pesan (kode negara + nomor tanpa +, spasi, atau strip)
const NOMOR_WHATSAPP = "6289690855947";

const pesanForm = document.getElementById("pesanForm");
const formStatus = document.getElementById("formStatus");

if (pesanForm) {
  const fields = [
    {
      input: document.getElementById("namaPengirim"),
      errorEl: document.getElementById("errorNama"),
      message: "Nama pengirim wajib diisi."
    },
    {
      input: document.getElementById("judulPesan"),
      errorEl: document.getElementById("errorJudul"),
      message: "Judul pesan wajib diisi."
    },
    {
      input: document.getElementById("isiPesan"),
      errorEl: document.getElementById("errorIsi"),
      message: "Isi pesan wajib diisi."
    }
  ];

  // Hapus tanda error saat pengguna mulai mengetik kembali
  fields.forEach(function (field) {
    if (!field.input) return;
    field.input.addEventListener("input", function () {
      field.input.classList.remove("input-error");
      if (field.errorEl) field.errorEl.textContent = "";
      if (formStatus && formStatus.classList.contains("error")) {
        formStatus.textContent = "";
        formStatus.className = "form-status";
      }
    });
  });

  pesanForm.addEventListener("submit", function (event) {
    // Mencegah halaman reload saat tombol Kirim ditekan
    event.preventDefault();

    let hasError = false;

    // Periksa setiap kolom; jika kosong beri tanda error dan pesan kecil
    fields.forEach(function (field) {
      if (!field.input) return;
      const val = field.input.value.trim();

      if (!val) {
        hasError = true;
        field.input.classList.add("input-error");
        if (field.errorEl) field.errorEl.textContent = field.message;
      }
    });

    if (hasError) {
      formStatus.textContent = "Harap lengkapi semua kolom yang masih kosong.";
      formStatus.className = "form-status error";
      return;
    }

    const nama = fields[0].input.value.trim();
    const judul = fields[1].input.value.trim();
    const isi = fields[2].input.value.trim();

    // Menyusun teks pesan untuk dikirim ke WhatsApp
    const teksPesan =
      "Halo, saya " + nama + ".\n" +
      "Judul: " + judul + "\n\n" +
      "Pesan:\n" + isi;

    // Mengkodekan teks agar aman sebagai parameter URL
    const pesanTerenkode = encodeURIComponent(teksPesan);

    // Membentuk tautan WhatsApp dan membukanya di tab baru
    const urlWhatsApp = "https://wa.me/" + NOMOR_WHATSAPP + "?text=" + pesanTerenkode;

    formStatus.textContent = "Pesan siap dikirim, silakan tekan kirim di WhatsApp.";
    formStatus.className = "form-status success";

    window.open(urlWhatsApp, "_blank", "noopener,noreferrer");
  });
}
