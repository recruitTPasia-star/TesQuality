// ============================================================================
// KONFIGURASI PORTAL ASESMEN QUALITY CONTROL (6 ALAT TES — BEBAS URUTAN)
// Pasangan file untuk index.html (tema hijau gelap) & Code_QC.js (9 tab)
// Tanpa modul C4; mengikuti pola konfigurasi Portal Mekanik
// ============================================================================
window.PORTAL_CONFIG = {
  APP_TITLE: "Portal Asesmen Terpadu — Kandidat Quality Control",
  COMPANY_NAME: "HR Assessment Center",

  // Ganti dengan Web App URL (/exec) hasil Deploy Code_QC.js di Google Sheets DB_Asesmen_QC
  WEBHOOK_URL: "https://script.google.com/macros/s/AKfycbyyiMTdA_g_2oldzp-p9BOjJQwaz9PZfWuV69J3o3-0TGF54w68_TeF5rqqOKYtA5QDlA/exec",

  // Kunci sesi unik di localStorage agar tidak bentrok dengan portal role lain
  STORAGE_KEY: "portal_qc_6tes_session_v1",

  // Aturan alur: bebas urutan pengerjaan, target 6 modul lengkap
  FREE_ORDER: true,
  REQUIRE_ALL_COMPLETED: true,

  // Daftar 6 alat tes QC (tanpa C4)
  MODULE_LIST: ["SET", "SPM", "TIU", "DISC", "KRAEPELIN", "PAPI"],

  // Pengaturan Keamanan & Anti-Cheat Global
  MAX_STRIKES: 3,
  TRANSITION_GRACE_MS: 3500,

  // Metadata & Durasi Kalibrasi per Modul
  MODULES: {
    SET: {
      code: "SET",
      badge: "Klerikal & Hitung Cepat",
      title: "SET Test (Hitung Cepat Klerikal)",
      subtitle: "90 Soal Hitung Cepat (5 Menit)",
      type: "set-input",
      durationSec: 5 * 60, // 5 menit (300 detik)
      summary: "90 soal hitung cepat (+, -, x, :) untuk mengukur kecepatan dan ketelitian kerja dengan norma terpisah Laki-laki & Perempuan.",
      rules: [
        "Ketik hasil hitungan yang tepat pada kolom tiap soal; tekan Enter atau Tab untuk berpindah cepat.",
        "Waktu pengerjaan 5 menit dan tersubmit otomatis saat waktu habis.",
        "Skor dikonversi berdasarkan norma jenis kelamin sesuai biodata Anda."
      ]
    },
    SPM: {
      code: "SPM",
      badge: "Penalaran Abstrak",
      title: "Tes SPM (Standard Progressive Matrices)",
      subtitle: "60 Soal Matriks Visual Set A–E (25 Menit)",
      type: "spm-image",
      durationSec: 25 * 60, // 25 menit (1500 detik)
      summary: "Melengkapi bagian berlubang pada 60 gambar matriks visual menggunakan nomor potongan gambar yang paling tepat.",
      rules: [
        "Pilih satu nomor gambar kecil di bagian bawah yang paling tepat menutup bagian berlubang pada gambar besar.",
        "Hanya ada satu jawaban benar pada tiap nomor.",
        "Waktu pengerjaan 25 menit; kerjakan dengan cepat dan teliti."
      ]
    },
    TIU: {
      code: "TIU",
      badge: "Analogi Visual",
      title: "Tes Intelegensi Umum (TIU 5)",
      subtitle: "30 Soal Penalaran Visual (6 Menit)",
      type: "tiu-mc",
      durationSec: 6 * 60, // 6 menit (360 detik)
      summary: "30 soal penalaran analogi gambar dan logika visual untuk mengukur kemampuan berpikir abstrak.",
      rules: [
        "Amati perubahan pola pada pasangan gambar pertama, lalu terapkan pola yang sama pada gambar berikutnya.",
        "Pilih satu jawaban paling tepat (A, B, C, D, atau E).",
        "Waktu pengerjaan 6 menit."
      ]
    },
    DISC: {
      code: "DISC",
      badge: "Profil Perilaku",
      title: "DISC Personality Assessment",
      subtitle: "24 Kelompok Pernyataan Most / Least (7 Menit)",
      type: "disc-matrix",
      durationSec: 7 * 60, // 7 menit (420 detik)
      summary: "24 kelompok pernyataan untuk memetakan gaya perilaku kerja Dominance, Influence, Steadiness, dan Compliance.",
      rules: [
        "Pada setiap nomor, pilih 1 pernyataan yang PALING menggambarkan diri Anda (P / Most) dan 1 yang PALING TIDAK menggambarkan diri Anda (K / Least).",
        "Kolom P dan K pada satu nomor tidak boleh dipilih pada baris yang sama.",
        "Waktu pengerjaan 7 menit."
      ]
    },
    KRAEPELIN: {
      code: "KRAEPELIN",
      badge: "Kecepatan & Ketahanan",
      title: "Tes Kraepelin (50 Lajur Standar Baku)",
      subtitle: "50 Lajur × 28 Angka (15 Detik / Lajur)",
      type: "kraepelin-grid",
      totalCols: 50,
      rowsPerCol: 28,
      secPerCol: 15, // 50 x 15 detik = 750 detik (12 menit 30 detik)
      transitionPauseMs: 1500, // Jeda 1,5 detik antar lajur
      summary: "Penjumlahan dua angka berdekatan dari bawah ke atas pada 50 lajur vertikal untuk mengukur kecepatan, ketelitian, keajegan, dan ketahanan kerja.",
      rules: [
        "Jumlahkan dua angka dari BAWAH ke ATAS, lalu ketik/klik DIGIT SATUANNYA saja (contoh: 7 + 8 = 15 → tekan 5).",
        "Selesaikan 3 soal latihan wajib terlebih dahulu sebelum tombol Mulai Tes aktif.",
        "Setiap lajur berdurasi 15 detik dan otomatis berpindah ke lajur berikutnya."
      ]
    },
    PAPI: {
      code: "PAPI",
      badge: "Inventori Kerja",
      title: "PAPI Kostick (Inventori Kepribadian Kerja)",
      subtitle: "90 Pasang Pernyataan A / B (15 Menit)",
      type: "papi-ab",
      durationSec: 15 * 60, // 15 menit (900 detik)
      summary: "90 pasang pernyataan pilihan paksa (A atau B) untuk memetakan 20 dimensi peran dan kebutuhan kerja.",
      rules: [
        "Pilih satu pernyataan (A atau B) yang paling sesuai dengan diri Anda dalam situasi kerja.",
        "Tidak ada jawaban benar atau salah; jawablah secara spontan dan konsisten.",
        "Waktu pengerjaan 15 menit; pastikan seluruh 90 nomor terisi."
      ]
    }
  }
};
