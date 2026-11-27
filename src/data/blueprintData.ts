import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase C (Kelas VI) Mata Pelajaran PJOK
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan default 30 butir soal PJOK Kurikulum Merdeka
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Gerak Dasar dan Konsep Gerak',
    tujuanPembelajaran:
      'Mengidentifikasi gerak lokomotor, nonlokomotor, manipulatif, serta memahami konsep ruang, usaha, dan keterhubungan dalam aktivitas gerak.',
    indikatorSoal:
      'Disajikan narasi aktivitas bermain bola basket mini, peserta didik dapat mengidentifikasi urutan gerak nonlokomotor dan gerak manipulatif dengan tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Gerak Dasar dan Konsep Gerak',
    tujuanPembelajaran:
      'Mengidentifikasi gerak lokomotor, nonlokomotor, manipulatif, serta memahami konsep ruang, usaha, dan keterhubungan dalam aktivitas gerak.',
    indikatorSoal:
      'Disajikan ilustrasi perubahan formasi lingkaran kecil menjadi melebar dalam gerak berirama beregu, peserta didik dapat menentukan konsep gerak ruang yang diterapkan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Gerak Dasar dan Konsep Gerak',
    tujuanPembelajaran:
      'Mengidentifikasi gerak lokomotor, nonlokomotor, manipulatif, serta memahami konsep ruang, usaha, dan keterhubungan dalam aktivitas gerak.',
    indikatorSoal:
      'Disajikan gambar kombinasi gerak lari dan melompati rintangan kun, peserta didik dapat menentukan teknik pendaratan yang aman bagi sendi lutut dan pergelangan kaki.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Strategi dan Taktik Permainan',
    tujuanPembelajaran:
      'Memahami strategi dan taktik permainan, menerapkan kerja sama tim, menunjukkan sportivitas, serta memahami modifikasi permainan yang inklusif.',
    indikatorSoal:
      'Disajikan diagram taktik permainan bola basket antara tim penyerang dan pertahanan zona, peserta didik dapat menganalisis tujuan taktik mengoper bola ke area luar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Strategi dan Taktik Permainan',
    tujuanPembelajaran:
      'Memahami strategi dan taktik permainan, menerapkan kerja sama tim, menunjukkan sportivitas, serta memahami modifikasi permainan yang inklusif.',
    indikatorSoal:
      'Disajikan situasi pertandingan kasti saat rekan setim melakukan kesalahan, peserta didik dapat menentukan sikap sportivitas dan kerja sama tim yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Strategi dan Taktik Permainan',
    tujuanPembelajaran:
      'Memahami strategi dan taktik permainan, menerapkan kerja sama tim, menunjukkan sportivitas, serta memahami modifikasi permainan yang inklusif.',
    indikatorSoal:
      'Disajikan kasus siswa yang baru pulih dari cedera ringan kaki, peserta didik dapat menentukan bentuk modifikasi permainan sepak bola yang inklusif dan aman.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Kebugaran Jasmani',
    tujuanPembelajaran:
      'Memahami komponen kebugaran jasmani, jenis latihan kardio, kekuatan, fleksibilitas, intensitas aktivitas fisik, dan manfaat gaya hidup aktif.',
    indikatorSoal:
      'Disajikan tujuan latihan untuk meningkatkan daya tahan jantung dan paru-paru, peserta didik dapat memilih jenis latihan kardiorespirasi yang sesuai.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Kebugaran Jasmani',
    tujuanPembelajaran:
      'Memahami komponen kebugaran jasmani, jenis latihan kardio, kekuatan, fleksibilitas, intensitas aktivitas fisik, dan manfaat gaya hidup aktif.',
    indikatorSoal:
      'Disajikan ciri respons napas dan kemampuan berbicara (talk test) saat bersepeda, peserta didik dapat mengklasifikasikan intensitas aktivitas fisik tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Kebugaran Jasmani',
    tujuanPembelajaran:
      'Memahami komponen kebugaran jasmani, jenis latihan kardio, kekuatan, fleksibilitas, intensitas aktivitas fisik, dan manfaat gaya hidup aktif.',
    indikatorSoal:
      'Disajikan kebiasaan gaya hidup sedentari bermain gawai sambil tiduran, peserta didik dapat menganalisis dampak jangka panjangnya terhadap kebugaran jasmani.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Sistem Tubuh dan Kesehatan',
    tujuanPembelajaran:
      'Memahami fungsi jantung, paru-paru, pembuluh darah, diafragma, serta peran aktivitas fisik terhadap kesehatan tubuh.',
    indikatorSoal:
      'Disajikan gambar anatomi organ dada, peserta didik dapat mengidentifikasi otot diafragma serta menjelaskan perannya saat proses menarik napas (inspirasi).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Sistem Tubuh dan Kesehatan',
    tujuanPembelajaran:
      'Memahami fungsi jantung, paru-paru, pembuluh darah, diafragma, serta peran aktivitas fisik terhadap kesehatan tubuh.',
    indikatorSoal:
      'Disajikan kondisi peningkatan denyut jantung dan napas saat lari bolak-balik, peserta didik dapat menjelaskan hubungan kerja paru-paru, jantung, dan pembuluh darah.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Sistem Tubuh dan Kesehatan',
    tujuanPembelajaran:
      'Memahami fungsi jantung, paru-paru, pembuluh darah, diafragma, serta peran aktivitas fisik terhadap kesehatan tubuh.',
    indikatorSoal:
      'Disajikan perbandingan kebugaran dua siswa dengan kebiasaan olahraga berbeda, peserta didik dapat menganalisis adaptasi fisiologis jantung dan paru-paru akibat latihan teratur.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Pola Hidup Sehat dan Gizi Seimbang',
    tujuanPembelajaran:
      'Memahami prinsip Isi Piringku, fungsi zat gizi, informasi nilai gizi pada kemasan, kebutuhan tidur, hidrasi, serta dampak konsumsi gula berlebihan.',
    indikatorSoal:
      'Disajikan menu sarapan sebelum olahraga, peserta didik dapat menentukan fungsi utama zat gizi karbohidrat bagi tubuh saat beraktivitas fisik.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Pola Hidup Sehat dan Gizi Seimbang',
    tujuanPembelajaran:
      'Memahami prinsip Isi Piringku, fungsi zat gizi, informasi nilai gizi pada kemasan, kebutuhan tidur, hidrasi, serta dampak konsumsi gula berlebihan.',
    indikatorSoal:
      'Disajikan informasi nilai gizi takaran saji dan kadar gula pada minuman kemasan, peserta didik dapat menentukan risiko kesehatan dari konsumsi gula berlebih.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Pola Hidup Sehat dan Gizi Seimbang',
    tujuanPembelajaran:
      'Memahami prinsip Isi Piringku, fungsi zat gizi, informasi nilai gizi pada kemasan, kebutuhan tidur, hidrasi, serta dampak konsumsi gula berlebihan.',
    indikatorSoal:
      'Disajikan narasi kebutuhan tidur dan hidrasi siswa usia SD, peserta didik dapat menjelaskan tujuan minum air putih yang cukup sebelum dan sesudah olahraga.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Cedera dan Pertolongan Pertama',
    tujuanPembelajaran:
      'Mengenali jenis dan tanda cedera, memahami prinsip pertolongan pertama metode RICE, serta mengetahui kondisi darurat yang memerlukan bantuan tenaga kesehatan.',
    indikatorSoal:
      'Disajikan ciri gejala nyeri, bengkak, dan kemerahan di pergelangan kaki setelah salah tumpuan, peserta didik dapat mengidentifikasi jenis cedera yang dialami.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Cedera dan Pertolongan Pertama',
    tujuanPembelajaran:
      'Mengenali jenis dan tanda cedera, memahami prinsip pertolongan pertama metode RICE, serta mengetahui kondisi darurat yang memerlukan bantuan tenaga kesehatan.',
    indikatorSoal:
      'Disajikan kasus siswa mengalami mimisan di lapangan sekolah, peserta didik dapat menentukan posisi tubuh dan langkah pertolongan pertama yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Cedera dan Pertolongan Pertama',
    tujuanPembelajaran:
      'Mengenali jenis dan tanda cedera, memahami prinsip pertolongan pertama metode RICE, serta mengetahui kondisi darurat yang memerlukan bantuan tenaga kesehatan.',
    indikatorSoal:
      'Disajikan kejadian darurat benturan keras dengan indikasi perubahan bentuk tulang dan pingsan, peserta didik dapat menentukan tindakan aman yang memerlukan rujukan tenaga kesehatan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Gerak Dasar dan Konsep Gerak',
    tujuanPembelajaran:
      'Mengidentifikasi gerak lokomotor, nonlokomotor, manipulatif, serta memahami konsep ruang, usaha, dan keterhubungan dalam aktivitas gerak.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang gerak dasar dan konsep usaha dalam permainan bola voli mini, peserta didik dapat memilih seluruh pernyataan yang benar (PGK).',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Strategi dan Taktik Permainan',
    tujuanPembelajaran:
      'Memahami strategi dan taktik permainan, menerapkan kerja sama tim, menunjukkan sportivitas, serta memahami modifikasi permainan yang inklusif.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang taktik penyerangan, modifikasi inklusif, dan sportivitas dalam permainan bola tangan, peserta didik dapat memilih seluruh pernyataan yang benar (PGK).',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Pola Hidup Sehat dan Gizi Seimbang',
    tujuanPembelajaran:
      'Memahami prinsip Isi Piringku, fungsi zat gizi, informasi nilai gizi pada kemasan, kebutuhan tidur, hidrasi, serta dampak konsumsi gula berlebihan.',
    indikatorSoal:
      'Disajikan gambar hidangan seimbang "Isi Piringku" dan air putih, peserta didik dapat menelaah dan memilih seluruh pernyataan yang benar mengenai proporsi porsi dan fungsi gizi (PGK).',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Gerak Dasar dan Konsep Gerak',
    tujuanPembelajaran:
      'Mengidentifikasi gerak lokomotor, nonlokomotor, manipulatif, serta memahami konsep ruang, usaha, dan keterhubungan dalam aktivitas gerak.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang kelompok gerak lokomotor, nonlokomotor, dan keterhubungan dalam lempar tangkap bola, peserta didik dapat menentukan kebenaran (Benar/Salah) tiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Strategi dan Taktik Permainan',
    tujuanPembelajaran:
      'Memahami strategi dan taktik permainan, menerapkan kerja sama tim, menunjukkan sportivitas, serta memahami modifikasi permainan yang inklusif.',
    indikatorSoal:
      'Disajikan tiga pernyataan mengenai taktik permainan net, kejujuran sportivitas, dan komunikasi ganda, peserta didik dapat menentukan kebenaran (Benar/Salah) tiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Kebugaran Jasmani',
    tujuanPembelajaran:
      'Memahami komponen kebugaran jasmani, jenis latihan kardio, kekuatan, fleksibilitas, intensitas aktivitas fisik, dan manfaat gaya hidup aktif.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang latihan kekuatan otot, fleksibilitas, dan tujuan pemanasan, peserta didik dapat menentukan kebenaran (Benar/Salah) tiap pernyataan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Kebugaran Jasmani',
    tujuanPembelajaran:
      'Memahami komponen kebugaran jasmani, jenis latihan kardio, kekuatan, fleksibilitas, intensitas aktivitas fisik, dan manfaat gaya hidup aktif.',
    indikatorSoal:
      'Disajikan tiga pernyataan terkait gaya hidup aktif, ciri intensitas berat, dan akumulasi durasi aktivitas 60 menit sehari, peserta didik dapat menilai kebenaran (Benar/Salah) tiap pernyataan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Sistem Tubuh dan Kesehatan',
    tujuanPembelajaran:
      'Memahami fungsi jantung, paru-paru, pembuluh darah, diafragma, serta peran aktivitas fisik terhadap kesehatan tubuh.',
    indikatorSoal:
      'Disajikan tiga pernyataan fungsi jantung, pembuluh darah arteri/vena, dan pertukaran gas di paru-paru, peserta didik dapat menentukan kebenaran (Benar/Salah) tiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Sistem Tubuh dan Kesehatan',
    tujuanPembelajaran:
      'Memahami fungsi jantung, paru-paru, pembuluh darah, diafragma, serta peran aktivitas fisik terhadap kesehatan tubuh.',
    indikatorSoal:
      'Disajikan tiga pernyataan mekanisme ekspirasi diafragma, lokasi pengukuran denyut nadi, dan dampak olahraga teratur, peserta didik dapat menganalisis kebenaran (Benar/Salah) tiap pernyataan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Pola Hidup Sehat dan Gizi Seimbang',
    tujuanPembelajaran:
      'Memahami prinsip Isi Piringku, fungsi zat gizi, informasi nilai gizi pada kemasan, kebutuhan tidur, hidrasi, serta dampak konsumsi gula berlebihan.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang membaca label nilai gizi, manfaat tidur cukup, dan sarapan sebelum olahraga, peserta didik dapat menentukan kebenaran (Benar/Salah) tiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Cedera dan Pertolongan Pertama',
    tujuanPembelajaran:
      'Mengenali jenis dan tanda cedera, memahami prinsip pertolongan pertama metode RICE, serta mengetahui kondisi darurat yang memerlukan bantuan tenaga kesehatan.',
    indikatorSoal:
      'Disajikan gambar empat langkah metode RICE pada cedera pergelangan kaki, peserta didik dapat mengevaluasi kebenaran (Benar/Salah) pada tiga pernyataan penerapan Rest, Ice, dan Elevation.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Cedera dan Pertolongan Pertama',
    tujuanPembelajaran:
      'Mengenali jenis dan tanda cedera, memahami prinsip pertolongan pertama metode RICE, serta mengetahui kondisi darurat yang memerlukan bantuan tenaga kesehatan.',
    indikatorSoal:
      'Disajikan tiga pernyataan mengenai penanganan luka lecet, kram otot betis, dan memar baru saat berolahraga, peserta didik dapat menganalisis kebenaran (Benar/Salah) tiap pernyataan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu memahami dan menerapkan konsep materi ${q.topic} dalam aktivitas PJOK.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan stimulus masalah tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('gerak') || t.includes('lokomotor') || t.includes('ruang')) {
    return 'Gerak Dasar dan Konsep Gerak';
  }
  if (t.includes('taktik') || t.includes('strategi') || t.includes('sportivitas') || t.includes('inklusif')) {
    return 'Strategi dan Taktik Permainan';
  }
  if (t.includes('kebugaran') || t.includes('intensitas') || t.includes('aktif')) {
    return 'Kebugaran Jasmani';
  }
  if (t.includes('jantung') || t.includes('paru') || t.includes('diafragma') || t.includes('organ') || t.includes('pembuluh')) {
    return 'Sistem Tubuh dan Kesehatan';
  }
  if (t.includes('gizi') || t.includes('piringku') || t.includes('tidur') || t.includes('hidrasi') || t.includes('gula')) {
    return 'Pola Hidup Sehat dan Gizi Seimbang';
  }
  if (t.includes('cedera') || t.includes('rice') || t.includes('pertolongan') || t.includes('darurat')) {
    return 'Cedera dan Pertolongan Pertama';
  }
  return 'Gerak Dasar dan Konsep Gerak';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  const elemenCountMap: Record<string, number> = {};
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
