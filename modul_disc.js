const MODUL_DISC = {
  id: "DISC",
  name: "Personality System Test (DISC)",
  shortName: "Tes DISC",
  subtitle: "24 Kotak Perilaku Kerja (Most & Least)",
  durationSec: 7 * 60, // 7 Menit
  type: "disc-matrix",
  instructionHTML: `
    <p>Tes ini memetakan gaya kerja dan kecenderungan perilaku alami Anda di lingkungan profesional.</p>
    <ul style="padding-left:18px; margin:8px 0 0 0; font-size:0.9rem; line-height:1.55;">
      <li>Setiap nomor berisi 4 pernyataan dengan 2 kolom: <strong>PALING (M)</strong> dan <strong>KURANG (L)</strong>.</li>
      <li>Pilih 1 pernyataan yang <strong>PALING menggambarkan</strong> diri Anda dan 1 pernyataan yang <strong>PALING TIDAK menggambarkan</strong> diri Anda.</li>
      <li><strong>Aturan Wajib:</strong> Pilihan PALING (M) dan KURANG (L) pada nomor yang sama <u>tidak boleh pada baris yang sama</u>.</li>
    </ul>
  `,
  questions: [
    { id: 1, options: [
      { text: "Mudah bergaul, ramah", p: "S", k: "S" },
      { text: "Penuh kepercayaan, percaya kepada orang lain.", p: "I", k: "I" },
      { text: "Petualang, pengambil resiko", p: "*", k: "D" },
      { text: "Toleran, Penuh hormat", p: "C", k: "C" }
    ]},
    { id: 2, options: [
      { text: "Lembut, Pendiam", p: "C", k: "*" },
      { text: "Optimis, Pengkhayal", p: "D", k: "D" },
      { text: "Pusat perhatian, Mudah bersosialisasi", p: "*", k: "I" },
      { text: "Pembuat perdamaian, Membawa ketenangan", p: "S", k: "S" }
    ]},
    { id: 3, options: [
      { text: "Mendorong orang lain", p: "I", k: "I" },
      { text: "Berjuang demi kesempurnaan", p: "*", k: "C" },
      { text: "Menjadi bagian tim", p: "*", k: "S" },
      { text: "Ingin mencapai tujuan", p: "D", k: "*" }
    ]},
    { id: 4, options: [
      { text: "Menjadi frustasi", p: "C", k: "C" },
      { text: "Memendam perasaan dalam hati", p: "S", k: "S" },
      { text: "Menceritakan sisi kehidupan", p: "*", k: "I" },
      { text: "Berpihak pada oposisi", p: "D", k: "D" }
    ]},
    { id: 5, options: [
      { text: "Hidup, Cerewet", p: "I", k: "*" },
      { text: "Bekerja dengan cepat, tekun", p: "D", k: "D" },
      { text: "Mencoba mempertahankan keseimbangan", p: "S", k: "S" },
      { text: "Mencoba mengikuti aturan", p: "*", k: "C" }
    ]},
    { id: 6, options: [
      { text: "Mengatur waktu secara efisien", p: "C", k: "*" },
      { text: "Sering terburu - buru, Merasa tertekan", p: "D", k: "D" },
      { text: "Hal - hal sosial merupakan hal yang penting", p: "I", k: "I" },
      { text: "Menyelesaikan apa yang telah dimulai", p: "S", k: "S" }
    ]},
    { id: 7, options: [
      { text: "Menolak perubahan mendadak", p: "S", k: "*" },
      { text: "Cenderung sering berjanji", p: "I", k: "I" },
      { text: "Menyendiri jika dibawah tekanan", p: "*", k: "C" },
      { text: "Tidak takut berkelahi", p: "*", k: "D" }
    ]},
    { id: 8, options: [
      { text: "Seorang pendukung yang baik", p: "I", k: "I" },
      { text: "Seorang pendengar yang baik", p: "S", k: "S" },
      { text: "Seorang penganalisa yang baik", p: "C", k: "C" },
      { text: "Seorang delegasi yang baik", p: "D", k: "D" }
    ]},
    { id: 9, options: [
      { text: "Yang penting adalah hasil", p: "D", k: "D" },
      { text: "Melakukan dengan benar, ketepatan dihitung", p: "C", k: "C" },
      { text: "Buat menjadi menyenangkan", p: "*", k: "I" },
      { text: "Mari melakukan bersama", p: "*", k: "S" }
    ]},
    { id: 10, options: [
      { text: "Akan melakukan tanpa kontrol diri", p: "*", k: "C" },
      { text: "Akan membeli berdasarkan hasrat", p: "D", k: "D" },
      { text: "Akan menunggu, Tidak ada tekanan", p: "S", k: "S" },
      { text: "Akan membelanjakan apa yang saya inginkan", p: "I", k: "*" }
    ]},
    { id: 11, options: [
      { text: "Ramah, Mudah berteman", p: "S", k: "*" },
      { text: "Unik, Bosan dengan rutinitas", p: "*", k: "I" },
      { text: "Aktif merubah hal - hal", p: "D", k: "D" },
      { text: "Menginginkan sesuatu yang pasti", p: "C", k: "C" }
    ]},
    { id: 12, options: [
      { text: "Non Konfrontasi, Mengalah", p: "*", k: "S" },
      { text: "Penuh dengan rincian", p: "C", k: "*" },
      { text: "Perubahan pada menit terakhir", p: "I", k: "I" },
      { text: "Penuntut, Perusak", p: "D", k: "D" }
    ]},
    { id: 13, options: [
      { text: "Menginginkan kemajuan", p: "D", k: "D" },
      { text: "Puas dengan beberapa hal, mudah puas", p: "S", k: "*" },
      { text: "Menggambarkan perasaan secara terbuka", p: "I", k: "*" },
      { text: "Rendah hati, sederhana", p: "*", k: "C" }
    ]},
    { id: 14, options: [
      { text: "Tenang, Pendiam", p: "C", k: "C" },
      { text: "Bahagia, Riang", p: "I", k: "I" },
      { text: "Menyenangkan, Baik", p: "S", k: "*" },
      { text: "Tegas, Berani", p: "D", k: "D" }
    ]},
    { id: 15, options: [
      { text: "Menghabiskan waktu berharga dengan orang lain", p: "S", k: "S" },
      { text: "Merencanakan masa depan, Menyiapkan diri", p: "C", k: "*" },
      { text: "Perjalanan menuju petualangan baru", p: "I", k: "I" },
      { text: "Mendapat penghargaan jika mencapai tujuan", p: "D", k: "D" }
    ]},
    { id: 16, options: [
      { text: "Peraturan perlu ditolak", p: "*", k: "D" },
      { text: "Peraturan membuat adil", p: "C", k: "*" },
      { text: "Peraturan membuat bosan", p: "I", k: "I" },
      { text: "Peraturan membuat aman", p: "S", k: "S" }
    ]},
    { id: 17, options: [
      { text: "Pendidikan, Kebudayaan", p: "*", k: "C" },
      { text: "Pencapaian, Penghargaan", p: "D", k: "D" },
      { text: "Keselamatan, Keamanan", p: "S", k: "S" },
      { text: "Sosial Pertemuan, Kelompok", p: "I", k: "*" }
    ]},
    { id: 18, options: [
      { text: "Bertanggung jawab, Pendekatan langsung", p: "D", k: "D" },
      { text: "Mudah bergaul, Antusias", p: "*", k: "I" },
      { text: "Mudah ditebak, Konsisten", p: "*", k: "S" },
      { text: "Waspada, Berhati - hati", p: "C", k: "*" }
    ]},
    { id: 19, options: [
      { text: "Tidak mudah dikalahkan", p: "D", k: "D" },
      { text: "Akan melakukan sesuai perintah mengikuti pimpinan", p: "S", k: "*" },
      { text: "Riang, Ceria", p: "I", k: "I" },
      { text: "Ingin segalanya teratur, Rapi", p: "*", k: "C" }
    ]},
    { id: 20, options: [
      { text: "Saya akan pimpin mereka", p: "D", k: "*" },
      { text: "Saya akan mengikuti", p: "S", k: "S" },
      { text: "Saya akan bujuk mereka", p: "I", k: "I" },
      { text: "Saya akan mendapatkan faktanya", p: "C", k: "*" }
    ]},
    { id: 21, options: [
      { text: "Memikirkan orang lain dahulu", p: "S", k: "S" },
      { text: "Kompetitif, Menyukai tantangan", p: "D", k: "D" },
      { text: "Optimis, Positif", p: "I", k: "I" },
      { text: "Berpikiran logis, Sistematis", p: "*", k: "C" }
    ]},
    { id: 22, options: [
      { text: "Menyenangkan orang, Ramah", p: "S", k: "S" },
      { text: "Tertawa Keras, hidup", p: "*", k: "I" },
      { text: "Berani, tegas", p: "D", k: "D" },
      { text: "Tenang, Pendiam", p: "C", k: "C" }
    ]},
    { id: 23, options: [
      { text: "Menginginkan kekuasaan lebih", p: "*", k: "D" },
      { text: "Menginginkan kesempatan baru", p: "I", k: "*" },
      { text: "Menghindari konflik apapun", p: "S", k: "S" },
      { text: "Menginginkan arah yang jelas", p: "*", k: "C" }
    ]},
    { id: 24, options: [
      { text: "Bisa diandalkan, Bisa digantungkan", p: "*", k: "S" },
      { text: "Kreatif, Unik", p: "I", k: "I" },
      { text: "Berorientasi kepada hasil, inti", p: "D", k: "*" },
      { text: "Memegang teguh standard tinggi, akurat", p: "C", k: "C" }
    ]}
  ],
  score(answersObj) {
    const most = { D: 0, I: 0, S: 0, C: 0, Star: 0 };
    const least = { D: 0, I: 0, S: 0, C: 0, Star: 0 };

    this.questions.forEach((q, idx) => {
      const a = answersObj[idx];
      if (a && a.mostIdx !== undefined && q.options[a.mostIdx]) {
        const pVal = q.options[a.mostIdx].p;
        if (pVal === "*") most.Star++; else most[pVal]++;
      }
      if (a && a.leastIdx !== undefined && q.options[a.leastIdx]) {
        const kVal = q.options[a.leastIdx].k;
        if (kVal === "*") least.Star++; else least[kVal]++;
      }
    });

    const diff = {
      D: most.D - least.D,
      I: most.I - least.I,
      S: most.S - least.S,
      C: most.C - least.C
    };

    const sorted = ["D", "I", "S", "C"].sort((a, b) => diff[b] - diff[a]);
    return { most, least, diff, primaryType: sorted[0] };
  }
};
