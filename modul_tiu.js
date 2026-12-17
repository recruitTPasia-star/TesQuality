const MODUL_TIU = {
  id: "TIU",
  name: "Tes Intelejensi Umum (TIU 5 - Analogi Gambar)",
  shortName: "Tes TIU",
  subtitle: "30 Soal Analogi Gambar (Pilihan A–E)",
  durationSec: 6 * 60, // 6 Menit (Sesuai standar TIU 5 6')
  type: "mc",
  instructionImage: "tiu_instruksi.png",
  instructionHTML: `
    <p>Seperti halnya gambar <strong>A</strong> diubah menjadi <strong>B</strong>, demikian pula gambar <strong>C</strong> diubah menjadi salah satu dari kelima gambar pilihan di bawahnya (<strong>A, B, C, D, atau E</strong>).</p>
    <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; padding:12px 14px; margin:12px 0; font-size:0.9rem;">
      <p style="margin:0 0 8px 0;"><strong>Contoh 1:</strong> Bila <strong>A</strong> dikecilkan diperoleh <strong>B</strong>. Bila sekarang <strong>C</strong> dikecilkan, diperoleh gambar pilihan kedua (<strong>B</strong>). Maka klik kotak gambar <strong>B</strong>.</p>
      <p style="margin:0;"><strong>Contoh 2:</strong> Bila <strong>A</strong> diputar diperoleh <strong>B</strong>. Bila <strong>C</strong> diputar dengan cara yang sama, carilah gambar hasil perubahannya di antara pilihan <strong>A sampai E</strong>.</p>
    </div>
    <ul style="padding-left:18px; margin:0; font-size:0.9rem;">
      <li>Amati perubahan pola dari <strong>A ke B</strong> pada gambar soal di atas, lalu terapkan perubahan yang sama pada <strong>C</strong>.</li>
      <li>Klik salah satu kotak gambar pilihan jawaban (<strong>A, B, C, D, atau E</strong>) di bawah soal.</li>
      <li>Waktu pengerjaan <strong>6 Menit</strong> untuk 30 soal.</li>
    </ul>
  `,

  // 30 SOAL TIU 5 (Gambar Soal Atas + 5 Gambar Opsi A-E + Kunci Resmi)
  questions: [
    // ================= SOAL 1 - 10 =================
    { no: 1,  q: "Soal No. 1: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_1_soal.png",  options: [{ value: "A", image: "tiu_1_1.png" }, { value: "B", image: "tiu_1_2.png" }, { value: "C", image: "tiu_1_3.png" }, { value: "D", image: "tiu_1_4.png" }, { value: "E", image: "tiu_1_5.png" }], key: "B" },
    { no: 2,  q: "Soal No. 2: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_2_soal.png",  options: [{ value: "A", image: "tiu_2_1.png" }, { value: "B", image: "tiu_2_2.png" }, { value: "C", image: "tiu_2_3.png" }, { value: "D", image: "tiu_2_4.png" }, { value: "E", image: "tiu_2_5.png" }], key: "E" },
    { no: 3,  q: "Soal No. 3: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_3_soal.png",  options: [{ value: "A", image: "tiu_3_1.png" }, { value: "B", image: "tiu_3_2.png" }, { value: "C", image: "tiu_3_3.png" }, { value: "D", image: "tiu_3_4.png" }, { value: "E", image: "tiu_3_5.png" }], key: "D" },
    { no: 4,  q: "Soal No. 4: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_4_soal.png",  options: [{ value: "A", image: "tiu_4_1.png" }, { value: "B", image: "tiu_4_2.png" }, { value: "C", image: "tiu_4_3.png" }, { value: "D", image: "tiu_4_4.png" }, { value: "E", image: "tiu_4_5.png" }], key: "D" },
    { no: 5,  q: "Soal No. 5: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_5_soal.png",  options: [{ value: "A", image: "tiu_5_1.png" }, { value: "B", image: "tiu_5_2.png" }, { value: "C", image: "tiu_5_3.png" }, { value: "D", image: "tiu_5_4.png" }, { value: "E", image: "tiu_5_5.png" }], key: "E" },
    { no: 6,  q: "Soal No. 6: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_6_soal.png",  options: [{ value: "A", image: "tiu_6_1.png" }, { value: "B", image: "tiu_6_2.png" }, { value: "C", image: "tiu_6_3.png" }, { value: "D", image: "tiu_6_4.png" }, { value: "E", image: "tiu_6_5.png" }], key: "D" },
    { no: 7,  q: "Soal No. 7: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_7_soal.png",  options: [{ value: "A", image: "tiu_7_1.png" }, { value: "B", image: "tiu_7_2.png" }, { value: "C", image: "tiu_7_3.png" }, { value: "D", image: "tiu_7_4.png" }, { value: "E", image: "tiu_7_5.png" }], key: "E" },
    { no: 8,  q: "Soal No. 8: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_8_soal.png",  options: [{ value: "A", image: "tiu_8_1.png" }, { value: "B", image: "tiu_8_2.png" }, { value: "C", image: "tiu_8_3.png" }, { value: "D", image: "tiu_8_4.png" }, { value: "E", image: "tiu_8_5.png" }], key: "A" },
    { no: 9,  q: "Soal No. 9: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_9_soal.png",  options: [{ value: "A", image: "tiu_9_1.png" }, { value: "B", image: "tiu_9_2.png" }, { value: "C", image: "tiu_9_3.png" }, { value: "D", image: "tiu_9_4.png" }, { value: "E", image: "tiu_9_5.png" }], key: "E" },
    { no: 10, q: "Soal No. 10: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_10_soal.png", options: [{ value: "A", image: "tiu_10_1.png" }, { value: "B", image: "tiu_10_2.png" }, { value: "C", image: "tiu_10_3.png" }, { value: "D", image: "tiu_10_4.png" }, { value: "E", image: "tiu_10_5.png" }], key: "C" },

    // ================= SOAL 11 - 20 =================
    { no: 11, q: "Soal No. 11: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_11_soal.png", options: [{ value: "A", image: "tiu_11_1.png" }, { value: "B", image: "tiu_11_2.png" }, { value: "C", image: "tiu_11_3.png" }, { value: "D", image: "tiu_11_4.png" }, { value: "E", image: "tiu_11_5.png" }], key: "E" },
    { no: 12, q: "Soal No. 12: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_12_soal.png", options: [{ value: "A", image: "tiu_12_1.png" }, { value: "B", image: "tiu_12_2.png" }, { value: "C", image: "tiu_12_3.png" }, { value: "D", image: "tiu_12_4.png" }, { value: "E", image: "tiu_12_5.png" }], key: "D" },
    { no: 13, q: "Soal No. 13: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_13_soal.png", options: [{ value: "A", image: "tiu_13_1.png" }, { value: "B", image: "tiu_13_2.png" }, { value: "C", image: "tiu_13_3.png" }, { value: "D", image: "tiu_13_4.png" }, { value: "E", image: "tiu_13_5.png" }], key: "E" },
    { no: 14, q: "Soal No. 14: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_14_soal.png", options: [{ value: "A", image: "tiu_14_1.png" }, { value: "B", image: "tiu_14_2.png" }, { value: "C", image: "tiu_14_3.png" }, { value: "D", image: "tiu_14_4.png" }, { value: "E", image: "tiu_14_5.png" }], key: "C" },
    { no: 15, q: "Soal No. 15: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_15_soal.png", options: [{ value: "A", image: "tiu_15_1.png" }, { value: "B", image: "tiu_15_2.png" }, { value: "C", image: "tiu_15_3.png" }, { value: "D", image: "tiu_15_4.png" }, { value: "E", image: "tiu_15_5.png" }], key: "B" },
    { no: 16, q: "Soal No. 16: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_16_soal.png", options: [{ value: "A", image: "tiu_16_1.png" }, { value: "B", image: "tiu_16_2.png" }, { value: "C", image: "tiu_16_3.png" }, { value: "D", image: "tiu_16_4.png" }, { value: "E", image: "tiu_16_5.png" }], key: "C" },
    { no: 17, q: "Soal No. 17: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_17_soal.png", options: [{ value: "A", image: "tiu_17_1.png" }, { value: "B", image: "tiu_17_2.png" }, { value: "C", image: "tiu_17_3.png" }, { value: "D", image: "tiu_17_4.png" }, { value: "E", image: "tiu_17_5.png" }], key: "B" },
    { no: 18, q: "Soal No. 18: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_18_soal.png", options: [{ value: "A", image: "tiu_18_1.png" }, { value: "B", image: "tiu_18_2.png" }, { value: "C", image: "tiu_18_3.png" }, { value: "D", image: "tiu_18_4.png" }, { value: "E", image: "tiu_18_5.png" }], key: "C" },
    { no: 19, q: "Soal No. 19: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_19_soal.png", options: [{ value: "A", image: "tiu_19_1.png" }, { value: "B", image: "tiu_19_2.png" }, { value: "C", image: "tiu_19_3.png" }, { value: "D", image: "tiu_19_4.png" }, { value: "E", image: "tiu_19_5.png" }], key: "D" },
    { no: 20, q: "Soal No. 20: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_20_soal.png", options: [{ value: "A", image: "tiu_20_1.png" }, { value: "B", image: "tiu_20_2.png" }, { value: "C", image: "tiu_20_3.png" }, { value: "D", image: "tiu_20_4.png" }, { value: "E", image: "tiu_20_5.png" }], key: "D" },

    // ================= SOAL 21 - 30 =================
    { no: 21, q: "Soal No. 21: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_21_soal.png", options: [{ value: "A", image: "tiu_21_1.png" }, { value: "B", image: "tiu_21_2.png" }, { value: "C", image: "tiu_21_3.png" }, { value: "D", image: "tiu_21_4.png" }, { value: "E", image: "tiu_21_5.png" }], key: "C" },
    { no: 22, q: "Soal No. 22: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_22_soal.png", options: [{ value: "A", image: "tiu_22_1.png" }, { value: "B", image: "tiu_22_2.png" }, { value: "C", image: "tiu_22_3.png" }, { value: "D", image: "tiu_22_4.png" }, { value: "E", image: "tiu_22_5.png" }], key: "C" },
    { no: 23, q: "Soal No. 23: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_23_soal.png", options: [{ value: "A", image: "tiu_23_1.png" }, { value: "B", image: "tiu_23_2.png" }, { value: "C", image: "tiu_23_3.png" }, { value: "D", image: "tiu_23_4.png" }, { value: "E", image: "tiu_23_5.png" }], key: "D" },
    { no: 24, q: "Soal No. 24: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_24_soal.png", options: [{ value: "A", image: "tiu_24_1.png" }, { value: "B", image: "tiu_24_2.png" }, { value: "C", image: "tiu_24_3.png" }, { value: "D", image: "tiu_24_4.png" }, { value: "E", image: "tiu_24_5.png" }], key: "D" },
    { no: 25, q: "Soal No. 25: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_25_soal.png", options: [{ value: "A", image: "tiu_25_1.png" }, { value: "B", image: "tiu_25_2.png" }, { value: "C", image: "tiu_25_3.png" }, { value: "D", image: "tiu_25_4.png" }, { value: "E", image: "tiu_25_5.png" }], key: "E" },
    { no: 26, q: "Soal No. 26: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_26_soal.png", options: [{ value: "A", image: "tiu_26_1.png" }, { value: "B", image: "tiu_26_2.png" }, { value: "C", image: "tiu_26_3.png" }, { value: "D", image: "tiu_26_4.png" }, { value: "E", image: "tiu_26_5.png" }], key: "A" },
    { no: 27, q: "Soal No. 27: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_27_soal.png", options: [{ value: "A", image: "tiu_27_1.png" }, { value: "B", image: "tiu_27_2.png" }, { value: "C", image: "tiu_27_3.png" }, { value: "D", image: "tiu_27_4.png" }, { value: "E", image: "tiu_27_5.png" }], key: "B" },
    { no: 28, q: "Soal No. 28: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_28_soal.png", options: [{ value: "A", image: "tiu_28_1.png" }, { value: "B", image: "tiu_28_2.png" }, { value: "C", image: "tiu_28_3.png" }, { value: "D", image: "tiu_28_4.png" }, { value: "E", image: "tiu_28_5.png" }], key: "E" },
    { no: 29, q: "Soal No. 29: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_29_soal.png", options: [{ value: "A", image: "tiu_29_1.png" }, { value: "B", image: "tiu_29_2.png" }, { value: "C", image: "tiu_29_3.png" }, { value: "D", image: "tiu_29_4.png" }, { value: "E", image: "tiu_29_5.png" }], key: "C" },
    { no: 30, q: "Soal No. 30: Seperti halnya A diubah menjadi B, demikian pula C diubah menjadi...", image: "tiu_30_soal.png", options: [{ value: "A", image: "tiu_30_1.png" }, { value: "B", image: "tiu_30_2.png" }, { value: "C", image: "tiu_30_3.png" }, { value: "D", image: "tiu_30_4.png" }, { value: "E", image: "tiu_30_5.png" }], key: "E" }
  ],

  // TABEL NORMA RESMI TIU 5 (6') -> WS & KRIT
  norma: [
    { min: 29, max: 30, ws: 17, code: "BS", label: "BS (Baik Sekali)" },
    { min: 27, max: 28, ws: 16, code: "B",  label: "B (Baik)" },
    { min: 25, max: 26, ws: 15, code: "B",  label: "B (Baik)" },
    { min: 23, max: 24, ws: 14, code: "B",  label: "B (Baik)" },
    { min: 22, max: 22, ws: 13, code: "B",  label: "B (Baik)" },
    { min: 20, max: 21, ws: 12, code: "S",  label: "S (Sedang)" },
    { min: 18, max: 19, ws: 11, code: "S",  label: "S (Sedang)" },
    { min: 16, max: 17, ws: 10, code: "S",  label: "S (Sedang)" },
    { min: 14, max: 15, ws: 9,  code: "S",  label: "S (Sedang)" },
    { min: 12, max: 13, ws: 8,  code: "S",  label: "S (Sedang)" },
    { min: 10, max: 11, ws: 7,  code: "K",  label: "K (Kurang)" },
    { min: 8,  max: 9,  ws: 6,  code: "K",  label: "K (Kurang)" },
    { min: 6,  max: 7,  ws: 5,  code: "K",  label: "K (Kurang)" },
    { min: 4,  max: 5,  ws: 4,  code: "K",  label: "K (Kurang)" },
    { min: 3,  max: 3,  ws: 3,  code: "KS", label: "KS (Kurang Sekali)" },
    { min: 1,  max: 2,  ws: 2,  code: "KS", label: "KS (Kurang Sekali)" },
    { min: 0,  max: 0,  ws: 1,  code: "KS", label: "KS (Kurang Sekali)" }
  ],

  getQuestions() {
    return this.questions;
  },

  score(answersObj) {
    let rawScore = 0;
    const total = this.questions.length;

    this.questions.forEach((item, idx) => {
      const ans = answersObj[idx] ? String(answersObj[idx]).trim().toUpperCase() : "";
      if (ans === String(item.key).trim().toUpperCase()) {
        rawScore++;
      }
    });

    const percentage = Math.round((rawScore / total) * 100);
    const n = this.norma.find(r => rawScore >= r.min && rawScore <= r.max) || {
      ws: 1,
      code: "KS",
      label: "KS (Kurang Sekali)"
    };

    return {
      rawScore: rawScore,
      totalQuestions: total,
      percentage: percentage + "%",
      standardScore: "WS " + n.ws,
      category: n.label
    };
  }
};
