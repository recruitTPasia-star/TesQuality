const MODUL_SET = {
  id: "SET",
  name: "SET Test",
  shortName: "SET Test",
  subtitle: "90 Soal Hitung Cepat (5 Menit) • Norma Gender (Female / Male)",
  durationSec: 5 * 60, // 5 Menit (300 detik)
  type: "input",
  instructionHTML: `
    <p>Pada <strong>SET Test</strong>, Anda akan mengerjakan <strong>90 soal hitung cepat</strong> (penjumlahan, pengurangan, perkalian, dan pembagian) dalam waktu <strong>5 menit</strong>.</p>
    <ul style="padding-left:18px; margin:10px 0 0 0; font-size:0.9rem; line-height:1.55;">
      <li>Ketik hasil hitungan yang tepat pada kolom jawaban di tiap soal.</li>
      <li>Bekerjalah secepat dan seteliti mungkin; jika ragu, isi jawaban terbaik lalu segera lanjut ke soal berikutnya.</li>
      <li>Skor mentah (<em>Raw Score</em>) akan dikonversi otomatis ke <strong>WS</strong> dan <strong>Nilai</strong> berdasarkan norma <strong>Laki-laki (Male)</strong> atau <strong>Perempuan (Female)</strong> sesuai biodata Anda.</li>
    </ul>
  `,

  questions: [
    { no: 1, q: "45 + 40 =", key: "85" },
    { no: 2, q: "64 x 5 =", key: "320" },
    { no: 3, q: "78 - 5 =", key: "73" },
    { no: 4, q: "99 : 9 =", key: "11" },
    { no: 5, q: "125 + 4 =", key: "129" },
    { no: 6, q: "65 x 3 =", key: "195" },
    { no: 7, q: "86 - 35 =", key: "51" },
    { no: 8, q: "385 : 11 =", key: "35" },
    { no: 9, q: "53 + 6 =", key: "59" },
    { no: 10, q: "97 x 3 =", key: "291" },
    { no: 11, q: "485 - 54 =", key: "431" },
    { no: 12, q: "161 : 7 =", key: "23" },
    { no: 13, q: "63 + 39 =", key: "102" },
    { no: 14, q: "74 x 9 =", key: "666" },
    { no: 15, q: "127 - 32 =", key: "95" },
    { no: 16, q: "440 : 8 =", key: "55" },
    { no: 17, q: "77 + 44 =", key: "121" },
    { no: 18, q: "81 x 5 =", key: "405" },
    { no: 19, q: "425 - 42 =", key: "383" },
    { no: 20, q: "234 : 6 =", key: "39" },
    { no: 21, q: "50 + 69 =", key: "119" },
    { no: 22, q: "95 x 5 =", key: "475" },
    { no: 23, q: "246 - 65 =", key: "181" },
    { no: 24, q: "675 : 9 =", key: "75" },
    { no: 25, q: "29 + 39 =", key: "68" },
    { no: 26, q: "27 x 34 =", key: "918" },
    { no: 27, q: "189 - 63 =", key: "126" },
    { no: 28, q: "395 : 5 =", key: "79" },
    { no: 29, q: "78 + 89 =", key: "167" },
    { no: 30, q: "31 x 27 =", key: "837" },
    { no: 31, q: "51 + 39 =", key: "90" },
    { no: 32, q: "22 x 9 =", key: "198" },
    { no: 33, q: "656 - 73 =", key: "583" },
    { no: 34, q: "728 : 8 =", key: "91" },
    { no: 35, q: "98 + 3 =", key: "101" },
    { no: 36, q: "57 x 3 =", key: "171" },
    { no: 37, q: "582 - 14 =", key: "568" },
    { no: 38, q: "370 : 5 =", key: "74" },
    { no: 39, q: "54 + 24 =", key: "78" },
    { no: 40, q: "5 x 77 =", key: "385" },
    { no: 41, q: "248 - 54 =", key: "194" },
    { no: 42, q: "534 : 6 =", key: "89" },
    { no: 43, q: "77 + 84 =", key: "161" },
    { no: 44, q: "21 x 32 =", key: "672" },
    { no: 45, q: "213 - 42 =", key: "171" },
    { no: 46, q: "297 : 9 =", key: "33" },
    { no: 47, q: "96 + 74 =", key: "170" },
    { no: 48, q: "62 x 3 =", key: "186" },
    { no: 49, q: "225 - 34 =", key: "191" },
    { no: 50, q: "720 : 6 =", key: "120" },
    { no: 51, q: "34 + 98 =", key: "132" },
    { no: 52, q: "87 x 9 =", key: "783" },
    { no: 53, q: "546 - 87 =", key: "459" },
    { no: 54, q: "248 : 4 =", key: "62" },
    { no: 55, q: "57 + 92 =", key: "149" },
    { no: 56, q: "54 x 4 =", key: "216" },
    { no: 57, q: "95 - 53 =", key: "42" },
    { no: 58, q: "365 : 5 =", key: "73" },
    { no: 59, q: "84 + 83 =", key: "167" },
    { no: 60, q: "33 x 21 =", key: "693" },
    { no: 61, q: "81 + 72 =", key: "153" },
    { no: 62, q: "19 x 3 =", key: "57" },
    { no: 63, q: "61 - 4 =", key: "57" },
    { no: 64, q: "108 : 12 =", key: "9" },
    { no: 65, q: "36 + 51 =", key: "87" },
    { no: 66, q: "95 x 9 =", key: "855" },
    { no: 67, q: "33 - 21 =", key: "12" },
    { no: 68, q: "252 : 7 =", key: "36" },
    { no: 69, q: "96 + 6 =", key: "102" },
    { no: 70, q: "12 x 77 =", key: "924" },
    { no: 71, q: "548 - 54 =", key: "494" },
    { no: 72, q: "368 : 8 =", key: "46" },
    { no: 73, q: "594 + 53 =", key: "647" },
    { no: 74, q: "24 x 12 =", key: "288" },
    { no: 75, q: "526 - 23 =", key: "503" },
    { no: 76, q: "756 : 9 =", key: "84" },
    { no: 77, q: "31 + 93 =", key: "124" },
    { no: 78, q: "93 x 9 =", key: "837" },
    { no: 79, q: "178 - 52 =", key: "126" },
    { no: 80, q: "588 : 6 =", key: "98" },
    { no: 81, q: "85 + 97 =", key: "182" },
    { no: 82, q: "22 x 7 =", key: "154" },
    { no: 83, q: "821 - 87 =", key: "734" },
    { no: 84, q: "216 : 4 =", key: "54" },
    { no: 85, q: "88 + 56 =", key: "144" },
    { no: 86, q: "57 x 4 =", key: "228" },
    { no: 87, q: "65 - 23 =", key: "42" },
    { no: 88, q: "168 : 3 =", key: "56" },
    { no: 89, q: "97 + 52 =", key: "149" },
    { no: 90, q: "31 x 13 =", key: "403" }
  ],

  normaFemale: [
    { min: 61, max: 999, ws: 99, code: "BS", label: "BS (Baik Sekali)" },
    { min: 53, max: 60,  ws: 95, code: "BS", label: "BS (Baik Sekali)" },
    { min: 46, max: 52,  ws: 90, code: "BS", label: "BS (Baik Sekali)" },
    { min: 41, max: 45,  ws: 80, code: "B",  label: "B (Baik)" },
    { min: 39, max: 40,  ws: 75, code: "B",  label: "B (Baik)" },
    { min: 36, max: 38,  ws: 70, code: "B",  label: "B (Baik)" },
    { min: 32, max: 35,  ws: 60, code: "S",  label: "S (Sedang)" },
    { min: 28, max: 31,  ws: 50, code: "S",  label: "S (Sedang)" },
    { min: 25, max: 27,  ws: 40, code: "S",  label: "S (Sedang)" },
    { min: 22, max: 24,  ws: 30, code: "K",  label: "K (Kurang)" },
    { min: 20, max: 21,  ws: 25, code: "K",  label: "K (Kurang)" },
    { min: 17, max: 19,  ws: 20, code: "K",  label: "K (Kurang)" },
    { min: 14, max: 16,  ws: 10, code: "KS", label: "KS (Kurang Sekali)" },
    { min: 9,  max: 13,  ws: 5,  code: "KS", label: "KS (Kurang Sekali)" },
    { min: 0,  max: 8,   ws: 1,  code: "KS", label: "KS (Kurang Sekali)" }
  ],

  normaMale: [
    { min: 72, max: 999, ws: 99, code: "BS", label: "BS (Baik Sekali)" },
    { min: 62, max: 71,  ws: 95, code: "BS", label: "BS (Baik Sekali)" },
    { min: 55, max: 61,  ws: 90, code: "BS", label: "BS (Baik Sekali)" },
    { min: 50, max: 54,  ws: 80, code: "B",  label: "B (Baik)" },
    { min: 47, max: 49,  ws: 75, code: "B",  label: "B (Baik)" },
    { min: 43, max: 46,  ws: 70, code: "B",  label: "B (Baik)" },
    { min: 38, max: 42,  ws: 60, code: "S",  label: "S (Sedang)" },
    { min: 34, max: 37,  ws: 50, code: "S",  label: "S (Sedang)" },
    { min: 30, max: 33,  ws: 40, code: "S",  label: "S (Sedang)" },
    { min: 27, max: 29,  ws: 30, code: "K",  label: "K (Kurang)" },
    { min: 24, max: 26,  ws: 25, code: "K",  label: "K (Kurang)" },
    { min: 21, max: 23,  ws: 20, code: "K",  label: "K (Kurang)" },
    { min: 16, max: 20,  ws: 10, code: "KS", label: "KS (Kurang Sekali)" },
    { min: 11, max: 15,  ws: 5,  code: "KS", label: "KS (Kurang Sekali)" },
    { min: 0,  max: 10,  ws: 1,  code: "KS", label: "KS (Kurang Sekali)" }
  ],

  getNormTableByGender(gender) {
    const g = String(gender || "").trim().toLowerCase();
    const isFemale = g.includes("perempuan") || g.includes("female") || g.includes("wanita") || g === "p" || g === "f";
    return isFemale ? this.normaFemale : this.normaMale;
  },

  getQuestions() {
    return this.questions;
  },

  score(answersObj, gender = "") {
    let rawScore = 0;
    const total = this.questions.length;
    const detailByNo = {};

    this.questions.forEach((item, idx) => {
      const keyField = item.no !== undefined ? item.no : idx;
      const rawAns = answersObj[idx] !== undefined ? answersObj[idx] : answersObj[keyField];
      const ans = rawAns !== undefined && rawAns !== null ? String(rawAns).trim().replace(/\s+/g, "") : "";
      const expected = item.key !== undefined && item.key !== null ? String(item.key).trim().replace(/\s+/g, "") : "";
      const isCorrect = Boolean(expected && ans === expected);
      if (isCorrect) rawScore++;
      detailByNo[item.no || (idx + 1)] = {
        answer: ans || null,
        key: expected || null,
        correct: isCorrect
      };
    });

    const table = this.getNormTableByGender(gender);
    const norm = table.find(r => rawScore >= r.min && rawScore <= r.max) || {
      ws: 1,
      code: "KS",
      label: "KS (Kurang Sekali)"
    };

    const percentage = total > 0 ? Math.round((rawScore / total) * 100) + "%" : "0%";

    return {
      rawScore: rawScore,
      totalQuestions: total,
      percentage: percentage,
      ws: norm.ws,
      code: norm.code,
      label: norm.label,
      detailByNo: detailByNo
    };
  }
};
