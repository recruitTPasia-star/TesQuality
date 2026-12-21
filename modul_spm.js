const MODUL_SPM = {
  id: "SPM",
  name: "Tes SPM (Standard Progressive Matrices)",
  shortName: "Tes SPM",
  subtitle: "60 Soal Matriks Visual (Set A–E)",
  durationSec: 25 * 60, // Sesuaikan durasi batas waktu SPM sesuai SOP HRD (detik)
  type: "image-choice",
  instructionHTML: `
    <p>Pada setiap soal terdapat sebuah <strong>gambar besar yang memiliki bagian berlubang</strong> dan beberapa <strong>gambar potongan kecil bernomor</strong> di bawahnya.</p>
    <ul style="padding-left:18px; margin:10px 0 0 0; font-size:0.9rem; line-height:1.55;">
      <li>Pilih <strong>satu gambar kecil</strong> yang paling tepat untuk menutup bagian berlubang sehingga gambar besar menjadi utuh.</li>
      <li>Hanya ada <strong>satu</strong> jawaban yang benar pada setiap soal.</li>
      <li>Waktu terbatas—bekerjalah dengan cepat dan teliti. Jika ragu, tentukan pilihan terbaik lalu segera lanjut ke soal berikutnya.</li>
      <li>Jangan membuat catatan atau mencoret-coret pada lembar/materi tes.</li>
    </ul>
  `,

  // 60 Soal SPM (Set A1-A12, B1-B12, C1-C12, D1-D12, E1-E12)
  // Ganti `key: null` dengan nomor kunci jawaban resmi ("1" s/d "6" atau "8")
  questions: [
    // ================= SET A (A1 - A12: 6 Pilihan 1-6) =================
    { no: 1,  code: "A1",  q: "Soal A1: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_a1.png",  options: ["1","2","3","4","5","6"], key: "4" },
    { no: 2,  code: "A2",  q: "Soal A2: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_a2.png",  options: ["1","2","3","4","5","6"], key: "5" },
    { no: 3,  code: "A3",  q: "Soal A3: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_a3.png",  options: ["1","2","3","4","5","6"], key: "1" },
    { no: 4,  code: "A4",  q: "Soal A4: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_a4.png",  options: ["1","2","3","4","5","6"], key: "2" },
    { no: 5,  code: "A5",  q: "Soal A5: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_a5.png",  options: ["1","2","3","4","5","6"], key: "6" },
    { no: 6,  code: "A6",  q: "Soal A6: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_a6.png",  options: ["1","2","3","4","5","6"], key: "3" },
    { no: 7,  code: "A7",  q: "Soal A7: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_a7.png",  options: ["1","2","3","4","5","6"], key: "6" },
    { no: 8,  code: "A8",  q: "Soal A8: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_a8.png",  options: ["1","2","3","4","5","6"], key: "2" },
    { no: 9,  code: "A9",  q: "Soal A9: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_a9.png",  options: ["1","2","3","4","5","6"], key: "1" },
    { no: 10, code: "A10", q: "Soal A10: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_a10.png", options: ["1","2","3","4","5","6"], key: "3" },
    { no: 11, code: "A11", q: "Soal A11: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_a11.png", options: ["1","2","3","4","5","6"], key: "4" },
    { no: 12, code: "A12", q: "Soal A12: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_a12.png", options: ["1","2","3","4","5","6"], key: "5" },

    // ================= SET B (B1 - B12: 6 Pilihan 1-6) =================
    { no: 13, code: "B1",  q: "Soal B1: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_b1.png",  options: ["1","2","3","4","5","6"], key: "2" },
    { no: 14, code: "B2",  q: "Soal B2: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_b2.png",  options: ["1","2","3","4","5","6"], key: "6" },
    { no: 15, code: "B3",  q: "Soal B3: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_b3.png",  options: ["1","2","3","4","5","6"], key: "1" },
    { no: 16, code: "B4",  q: "Soal B4: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_b4.png",  options: ["1","2","3","4","5","6"], key: "2" },
    { no: 17, code: "B5",  q: "Soal B5: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_b5.png",  options: ["1","2","3","4","5","6"], key: "1" },
    { no: 18, code: "B6",  q: "Soal B6: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_b6.png",  options: ["1","2","3","4","5","6"], key: "3" },
    { no: 19, code: "B7",  q: "Soal B7: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_b7.png",  options: ["1","2","3","4","5","6"], key: "5" },
    { no: 20, code: "B8",  q: "Soal B8: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_b8.png",  options: ["1","2","3","4","5","6"], key: "6" },
    { no: 21, code: "B9",  q: "Soal B9: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_b9.png",  options: ["1","2","3","4","5","6"], key: "4" },
    { no: 22, code: "B10", q: "Soal B10: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_b10.png", options: ["1","2","3","4","5","6"], key: "3" },
    { no: 23, code: "B11", q: "Soal B11: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_b11.png", options: ["1","2","3","4","5","6"], key: "4" },
    { no: 24, code: "B12", q: "Soal B12: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_b12.png", options: ["1","2","3","4","5","6"], key: "5" },

    // ================= SET C (C1 - C6: 6 Pilihan 1-6 | C7 - C12: 8 Pilihan 1-8) =================
    { no: 25, code: "C1",  q: "Soal C1: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_c1.png",  options: ["1","2","3","4","5","6","7","8"], key: "8" },
    { no: 26, code: "C2",  q: "Soal C2: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_c2.png",  options: ["1","2","3","4","5","6","7","8"], key: "2" },
    { no: 27, code: "C3",  q: "Soal C3: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_c3.png",  options: ["1","2","3","4","5","6","7","8"], key: "3" },
    { no: 28, code: "C4",  q: "Soal C4: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_c4.png",  options: ["1","2","3","4","5","6","7","8"], key: "8" },
    { no: 29, code: "C5",  q: "Soal C5: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_c5.png",  options: ["1","2","3","4","5","6","7","8"], key: "7" },
    { no: 30, code: "C6",  q: "Soal C6: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_c6.png",  options: ["1","2","3","4","5","6","7","8"], key: "4" },
    { no: 31, code: "C7",  q: "Soal C7: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_c7.png",  options: ["1","2","3","4","5","6","7","8"], key: "5" },
    { no: 32, code: "C8",  q: "Soal C8: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_c8.png",  options: ["1","2","3","4","5","6","7","8"], key: "1" },
    { no: 33, code: "C9",  q: "Soal C9: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_c9.png",  options: ["1","2","3","4","5","6","7","8"], key: "7" },
    { no: 34, code: "C10", q: "Soal C10: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_c10.png", options: ["1","2","3","4","5","6","7","8"], key: "6" },
    { no: 35, code: "C11", q: "Soal C11: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_c11.png", options: ["1","2","3","4","5","6","7","8"], key: "1" },
    { no: 36, code: "C12", q: "Soal C12: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_c12.png", options: ["1","2","3","4","5","6","7","8"], key: "2" },

    // ================= SET D (D1 - D12: 8 Pilihan 1-8) =================
    { no: 37, code: "D1",  q: "Soal D1: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_d1.png",  options: ["1","2","3","4","5","6","7","8"], key: "3" },
    { no: 38, code: "D2",  q: "Soal D2: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_d2.png",  options: ["1","2","3","4","5","6","7","8"], key: "4" },
    { no: 39, code: "D3",  q: "Soal D3: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_d3.png",  options: ["1","2","3","4","5","6","7","8"], key: "3" },
    { no: 40, code: "D4",  q: "Soal D4: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_d4.png",  options: ["1","2","3","4","5","6","7","8"], key: "7" },
    { no: 41, code: "D5",  q: "Soal D5: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_d5.png",  options: ["1","2","3","4","5","6","7","8"], key: "8" },
    { no: 42, code: "D6",  q: "Soal D6: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_d6.png",  options: ["1","2","3","4","5","6","7","8"], key: "6" },
    { no: 43, code: "D7",  q: "Soal D7: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_d7.png",  options: ["1","2","3","4","5","6","7","8"], key: "5" },
    { no: 44, code: "D8",  q: "Soal D8: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_d8.png",  options: ["1","2","3","4","5","6","7","8"], key: "4" },
    { no: 45, code: "D9",  q: "Soal D9: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_d9.png",  options: ["1","2","3","4","5","6","7","8"], key: "1" },
    { no: 46, code: "D10", q: "Soal D10: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_d10.png", options: ["1","2","3","4","5","6","7","8"], key: "2" },
    { no: 47, code: "D11", q: "Soal D11: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_d11.png", options: ["1","2","3","4","5","6","7","8"], key: "5" },
    { no: 48, code: "D12", q: "Soal D12: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_d12.png", options: ["1","2","3","4","5","6","7","8"], key: "6" },

    // ================= SET E (E1 - E12: 8 Pilihan 1-8) =================
    { no: 49, code: "E1",  q: "Soal E1: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_e1.png",  options: ["1","2","3","4","5","6","7","8"], key: "7" },
    { no: 50, code: "E2",  q: "Soal E2: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_e2.png",  options: ["1","2","3","4","5","6","7","8"], key: "6" },
    { no: 51, code: "E3",  q: "Soal E3: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_e3.png",  options: ["1","2","3","4","5","6","7","8"], key: "8" },
    { no: 52, code: "E4",  q: "Soal E4: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_e4.png",  options: ["1","2","3","4","5","6","7","8"], key: "2" },
    { no: 53, code: "E5",  q: "Soal E5: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_e5.png",  options: ["1","2","3","4","5","6","7","8"], key: "1" },
    { no: 54, code: "E6",  q: "Soal E6: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_e6.png",  options: ["1","2","3","4","5","6","7","8"], key: "5" },
    { no: 55, code: "E7",  q: "Soal E7: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_e7.png",  options: ["1","2","3","4","5","6","7","8"], key: "1" },
    { no: 56, code: "E8",  q: "Soal E8: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_e8.png",  options: ["1","2","3","4","5","6","7","8"], key: "6" },
    { no: 57, code: "E9",  q: "Soal E9: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_e9.png",  options: ["1","2","3","4","5","6","7","8"], key: "3" },
    { no: 58, code: "E10", q: "Soal E10: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_e10.png", options: ["1","2","3","4","5","6","7","8"], key: "2" },
    { no: 59, code: "E11", q: "Soal E11: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_e11.png", options: ["1","2","3","4","5","6","7","8"], key: "4" },
    { no: 60, code: "E12", q: "Soal E12: Pilih nomor potongan gambar yang paling tepat untuk melengkapi bagian yang berlubang.", image: "spm_e12.png", options: ["1","2","3","4","5","6","7","8"], key: "5" }
  ],

  norma: [
    { min: 59, max: 60, p: 99, code: "BS", label: "BS (Baik Sekali)" },
    { min: 56, max: 58, p: 95, code: "BS", label: "BS (Baik Sekali)" },
    { min: 53, max: 55, p: 90, code: "B",  label: "B (Baik)" },
    { min: 52, max: 52, p: 85, code: "B",  label: "B (Baik)" },
    { min: 51, max: 51, p: 80, code: "B",  label: "B (Baik)" },
    { min: 50, max: 50, p: 75, code: "S+", label: "S+ (Sedang Atas)" },
    { min: 49, max: 49, p: 70, code: "S+", label: "S+ (Sedang Atas)" },
    { min: 48, max: 48, p: 65, code: "S+", label: "S+ (Sedang Atas)" },
    { min: 47, max: 47, p: 60, code: "S",  label: "S (Sedang)" },
    { min: 46, max: 46, p: 55, code: "S",  label: "S (Sedang)" },
    { min: 44, max: 45, p: 50, code: "S",  label: "S (Sedang)" },
    { min: 43, max: 43, p: 45, code: "S",  label: "S (Sedang)" },
    { min: 42, max: 42, p: 40, code: "S",  label: "S (Sedang)" },
    { min: 40, max: 41, p: 35, code: "S-", label: "S- (Sedang Bawah)" },
    { min: 37, max: 39, p: 30, code: "S-", label: "S- (Sedang Bawah)" },
    { min: 35, max: 36, p: 25, code: "S-", label: "S- (Sedang Bawah)" },
    { min: 32, max: 34, p: 20, code: "K",  label: "K (Kurang)" },
    { min: 28, max: 31, p: 15, code: "K",  label: "K (Kurang)" },
    { min: 21, max: 27, p: 10, code: "K",  label: "K (Kurang)" },
    { min: 12, max: 20, p: 5,  code: "KS", label: "KS (Kurang Sekali)" },
    { min: 0,  max: 11, p: 1,  code: "KS", label: "KS (Kurang Sekali)" }
  ],

  getQuestions() {
    return this.questions;
  },

  score(answersObj) {
    let rawScore = 0;
    const total = this.questions.length;
    const detailByCode = {};

    this.questions.forEach((item, idx) => {
      const ans = answersObj[idx] !== undefined && answersObj[idx] !== null
        ? String(answersObj[idx]).trim()
        : "";
      const expected = item.key !== undefined && item.key !== null
        ? String(item.key).trim()
        : "";
      const isCorrect = Boolean(expected && ans === expected);
      if (isCorrect) rawScore++;
      detailByCode[item.code] = {
        no: item.no,
        answer: ans || null,
        key: expected || null,
        correct: isCorrect
      };
    });

    const percentage = Math.round((rawScore / total) * 100);
    const n = this.norma.find(r => rawScore >= r.min && rawScore <= r.max) || {
      p: 1,
      code: "KS",
      label: "KS (Kurang Sekali)"
    };

    return {
      rawScore: rawScore,
      totalQuestions: total,
      percentage: percentage + "%",
      persentil: n.p,
      code: n.code,
      label: n.label,
      detailByCode: detailByCode
    };
  }
};
