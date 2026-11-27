import { Question } from '../types';
import imgGerakLompat from '../assets/images/gerak_lompat_pjok_1795786195664.jpg';
import imgTaktikBola from '../assets/images/taktik_permainan_bola_1795786196786.jpg';
import imgOrganTubuh from '../assets/images/organ_pernapasan_jantung_1795786196157.jpg';
import imgIsiPiringku from '../assets/images/isi_piringku_gizi_1795786198095.jpg';
import imgPertolonganRice from '../assets/images/pertolongan_pertama_rice_1795786198588.jpg';

export const INITIAL_QUESTIONS: Question[] = [
  // =========================================================================
  // --- PILIHAN GANDA (18 SOAL: NO. 1 s.d. 18) ---
  // =========================================================================

  // LINGKUP 1: Gerak Dasar dan Konsep Gerak (3 PG)
  {
    id: 1,
    type: 'pg',
    elemen: 'Gerak Dasar dan Konsep Gerak',
    topic: 'Gerak Lokomotor, Nonlokomotor, & Manipulatif',
    difficulty: 'Mudah',
    text: 'Saat bermain bola basket mini, Rani melakukan gerakan berdiri di tempat sambil memutar badan untuk menghindari sergapan lawan, lalu mengoper bola menggunakan kedua tangan ke arah temannya. Urutan jenis gerak dasar yang dilakukan Rani pada aktivitas tersebut adalah...',
    options: [
      { id: 'A', text: 'Gerak lokomotor kemudian gerak nonlokomotor' },
      { id: 'B', text: 'Gerak nonlokomotor kemudian gerak manipulatif' },
      { id: 'C', text: 'Gerak manipulatif kemudian gerak lokomotor' },
      { id: 'D', text: 'Gerak lokomotor kemudian gerak manipulatif' },
    ],
    correctAnswer: 'B',
    explanation:
      'Memutar badan tanpa berpindah tempat termasuk gerak nonlokomotor. Selanjutnya, mengoper bola dengan kedua tangan menggunakan objek/alat (bola) termasuk gerak manipulatif. Jadi urutannya adalah gerak nonlokomotor kemudian gerak manipulatif.',
  },
  {
    id: 2,
    type: 'pg',
    elemen: 'Gerak Dasar dan Konsep Gerak',
    topic: 'Konsep Ruang, Usaha, dan Keterhubungan',
    difficulty: 'Sedang',
    text: 'Dalam latihan gerak berirama beregu, guru meminta siswa bergerak maju ke tengah lapangan dengan langkah kecil yang cepat dan ringan sambil berpegangan tangan membentuk lingkaran kecil, lalu melebar ke tepi lapangan. Perubahan ukuran lingkaran dari kecil menjadi besar tersebut menunjukkan penerapan konsep gerak...',
    options: [
      { id: 'A', text: 'Ruang (perluasan area gerak)' },
      { id: 'B', text: 'Keseimbangan statis di tempat' },
      { id: 'C', text: 'Kekuatan maksimal otot lengan' },
      { id: 'D', text: 'Ketepatan sasaran gerak manipulatif' },
    ],
    correctAnswer: 'A',
    explanation:
      'Konsep ruang dalam aktivitas gerak meliputi arah (maju/mundur), level (tinggi/rendah), serta luas area gerak (sempit/lebar). Perubahan formasi dari lingkaran kecil menjadi melebar menunjukkan pemanfaatan ruang.',
  },
  {
    id: 3,
    type: 'pg',
    elemen: 'Gerak Dasar dan Konsep Gerak',
    topic: 'Kombinasi Gerak Dasar Melompat',
    difficulty: 'Sedang',
    imageUrl: imgGerakLompat,
    imageCaption: 'Ilustrasi gerakan berlari dan melompati rintangan kun di lapangan',
    text: 'Perhatikan gambar di atas! Seorang siswa melakukan awalan lari kemudian menolakkan kaki untuk melompat melewati rintangan kun ke depan. Agar terhindar dari cedera lutut dan pergelangan kaki saat mendarat kembali di lapangan, teknik pendaratan yang paling tepat dilakukan adalah...',
    options: [
      { id: 'A', text: 'Mendarat dengan tumit lurus dan posisi lutut terkunci kaku' },
      { id: 'B', text: 'Mendarat menggunakan ujung telapak kaki diikuti menekuk kedua lutut secara lentur' },
      { id: 'C', text: 'Mendarat dengan satu kaki saja agar bisa langsung berlari cepat' },
      { id: 'D', text: 'Mencondongkan badan jauh ke belakang sambil meluruskan kedua tungkai' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kombinasi gerak pada gambar adalah lari dan melompat (gerak lokomotor). Saat mendarat, mengeper atau menekuk kedua lutut dan menggunakan bagian depan telapak kaki berfungsi meredam benturan sehingga sendi lutut serta pergelangan kaki tetap aman.',
  },

  // LINGKUP 2: Strategi dan Taktik Permainan (3 PG)
  {
    id: 4,
    type: 'pg',
    elemen: 'Strategi dan Taktik Permainan',
    topic: 'Taktik Penyerangan Permainan Invasi',
    difficulty: 'Sedang',
    imageUrl: imgTaktikBola,
    imageCaption: 'Diagram taktik mengoper bola tim biru menghadapi pertahanan zona tim merah',
    text: 'Perhatikan diagram taktik permainan bola basket pada gambar di atas! Empat pemain penyerang (biru) menyebar di luar garis lengkung dan saling mengoper bola dengan cepat menghadapi tiga pemain bertahan (merah) yang menjaga area dekat ring. Tujuan utama dari taktik penyerangan tersebut adalah...',
    options: [
      { id: 'A', text: 'Menarik pemain bertahan bergerak sehingga tercipta ruang kosong untuk mencetak angka' },
      { id: 'B', text: 'Menghabiskan waktu permainan agar tidak perlu melakukan tembakan ke ring' },
      { id: 'C', text: 'Membuat semua pemain bertahan dan penyerang berkumpul di satu sudut lapangan' },
      { id: 'D', text: 'Menghindari kontak mata antaranggota tim agar lawan tidak mengetahui posisi bola' },
    ],
    correctAnswer: 'A',
    explanation:
      'Dalam permainan invasi seperti bola basket, menyebar (spacing) dan mengoper bola cepat ke berbagai sisi bertujuan memaksa pertahanan zona lawan bergeser sehingga membuka celah ruang kosong bagi rekan setim untuk menerobos atau menembak bebas.',
  },
  {
    id: 5,
    type: 'pg',
    elemen: 'Strategi dan Taktik Permainan',
    topic: 'Kerja Sama dan Sportivitas',
    difficulty: 'Mudah',
    text: 'Pada babak final pertandingan kasti antarkelas, tim Bima tertinggal dua poin. Salah satu rekan setim Bima tidak sengaja gagal menangkap bola mudah sehingga lawan mencetak poin tambahan. Sikap sportivitas dan kerja sama tim terbaik yang seharusnya ditunjukkan Bima adalah...',
    options: [
      { id: 'A', text: 'Memarahi teman tersebut di lapangan agar tidak mengulangi kesalahannya' },
      { id: 'B', text: 'Meminta wasit mengganti teman tersebut saat permainan masih berjalan' },
      { id: 'C', text: 'Tetap menyemangati teman tersebut dan fokus mengatur kembali posisi penjagaan tim' },
      { id: 'D', text: 'Menyalahkan kondisi lapangan kepada panitia supaya pertandingan diulang' },
    ],
    correctAnswer: 'C',
    explanation:
      'Sportivitas dan kerja sama tim berarti saling mendukung saat menang maupun tertinggal, tidak menyalahkan rekan satu tim, serta tetap menjaga semangat dan komunikasi positif untuk memperbaiki strategi tim.',
  },
  {
    id: 6,
    type: 'pg',
    elemen: 'Strategi dan Taktik Permainan',
    topic: 'Modifikasi Permainan Inklusif',
    difficulty: 'Sedang',
    text: 'Di kelas VI terdapat seorang siswa bernama Adi yang baru pulih dari cedera ringan kaki sehingga belum boleh berlari kencang, namun ia sangat ingin ikut bermain sepak bola bersama teman-temannya. Modifikasi aturan permainan yang paling inklusif agar Adi tetap dapat bermain dengan aman dan gembira adalah...',
    options: [
      { id: 'A', text: 'Melarang Adi masuk lapangan dan hanya menyuruhnya menonton dari pinggir lapangan' },
      { id: 'B', text: 'Menerapkan aturan jalan cepat (walking football) atau memberi peran penjaga gawang/pengumpan aman tanpa tekel' },
      { id: 'C', text: 'Tetap bermain sepak bola normal dengan kecepatan penuh tanpa mengubah aturan apa pun' },
      { id: 'D', text: 'Membuat aturan hanya siswa yang paling cepat berlari saja yang boleh menyentuh bola' },
    ],
    correctAnswer: 'B',
    explanation:
      'Modifikasi permainan yang inklusif menyesuaikan aturan, alat, atau peran agar setiap peserta didik dengan kemampuan atau kondisi fisik yang berbeda tetap bisa berpartisipasi aktif, merasa dihargai, dan aman dari cedera.',
  },

  // LINGKUP 3: Kebugaran Jasmani (3 PG)
  {
    id: 7,
    type: 'pg',
    elemen: 'Kebugaran Jasmani',
    topic: 'Komponen Kebugaran Jasmani & Jenis Latihan',
    difficulty: 'Mudah',
    text: 'Siti ingin meningkatkan daya tahan jantung dan paru-parunya (kardiorespirasi) agar tidak mudah terengah-engah saat mengikuti kegiatan jalan santai sekolah. Jenis latihan kebugaran jasmani yang paling sesuai untuk tujuan Siti adalah...',
    options: [
      { id: 'A', text: 'Melakukan peregangan statis duduk mencium lutut selama 20 detik' },
      { id: 'B', text: 'Berdiri satu kaki dengan mata tertutup untuk melatih keseimbangan' },
      { id: 'C', text: 'Lari santai (joging), bersepeda, atau lompat tali secara berkesinambungan' },
      { id: 'D', text: 'Mendorong dinding sekuat tenaga selama 5 detik tanpa bergerak' },
    ],
    correctAnswer: 'C',
    explanation:
      'Daya tahan jantung dan paru-paru (kardiorespirasi) dilatih dengan latihan aerobik berirama yang melibatkan otot besar secara terus-menerus, seperti joging, bersepeda, berenang, atau lompat tali.',
  },
  {
    id: 8,
    type: 'pg',
    elemen: 'Kebugaran Jasmani',
    topic: 'Intensitas Aktivitas Fisik',
    difficulty: 'Sedang',
    text: 'Made sedang melakukan olahraga bersepeda santai pada sore hari. Saat diuji menggunakan metode "tes bicara" (talk test), Made merasakan detak jantung dan napasnya lebih cepat dari biasanya, tubuhnya berkeringat, ia masih mampu berbicara kalimat pendek, tetapi sudah tidak sanggup bernyanyi dengan lancar. Intensitas aktivitas fisik yang sedang dilakukan Made tergolong...',
    options: [
      { id: 'A', text: 'Aktivitas sedentari (diam/kurang gerak)' },
      { id: 'B', text: 'Intensitas ringan' },
      { id: 'C', text: 'Intensitas sedang' },
      { id: 'D', text: 'Intensitas sangat berat maksimal' },
    ],
    correctAnswer: 'C',
    explanation:
      'Pada aktivitas fisik intensitas sedang, detak jantung dan laju napas meningkat serta tubuh berkeringat. Ciri khas tes bicaranya adalah pelaku masih dapat berbicara dengan lancar/kalimat pendek, tetapi tidak dapat bernyanyi dengan nyaman.',
  },
  {
    id: 9,
    type: 'pg',
    elemen: 'Kebugaran Jasmani',
    topic: 'Manfaat Gaya Hidup Aktif',
    difficulty: 'Sukar',
    text: 'Seorang anak sekolah dasar lebih sering menghabiskan waktu luang dengan bermain gawai sambil tiduran selama berjam-jam dibandingkan bermain aktif di luar rumah. Dampak jangka panjang dari kurangnya gaya hidup aktif tersebut terhadap kebugaran jasmaninya adalah...',
    options: [
      { id: 'A', text: 'Kapasitas paru-paru meningkat drastis dan massa otot menjadi lebih kuat' },
      { id: 'B', text: 'Risiko penumpukan lemak berlebih (obesitas), otot mudah lemah, dan tubuh cepat lelah saat beraktivitas' },
      { id: 'C', text: 'Kepadatan tulang bertambah tinggi karena sendi tidak pernah menerima beban gerak' },
      { id: 'D', text: 'Kelenturan sendi tubuh meningkat secara otomatis tanpa perlu peregangan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Gaya hidup kurang gerak (sedentari) menurunkan kebugaran jantung-paru, melemahkan kekuatan otot dan tulang, memicu penumpukan kalori menjadi lemak berlebih (obesitas), serta membuat tubuh cepat lelah saat melakukan kegiatan sehari-hari.',
  },

  // LINGKUP 4: Sistem Tubuh dan Kesehatan (3 PG)
  {
    id: 10,
    type: 'pg',
    elemen: 'Sistem Tubuh dan Kesehatan',
    topic: 'Fungsi Organ Pernapasan & Diafragma',
    difficulty: 'Mudah',
    imageUrl: imgOrganTubuh,
    imageCaption: 'Ilustrasi organ pernapasan, jantung, dan otot di bawah rongga dada',
    text: 'Perhatikan gambar organ tubuh manusia di atas! Di bagian bawah kedua paru-paru terdapat otot besar berbentuk seperti kubah melengkung berwarna merah-oranye yang memisahkan rongga dada dan rongga perut. Nama otot tersebut beserta fungsinya saat kita menarik napas (inspirasi) adalah...',
    options: [
      { id: 'A', text: 'Diafragma; otot ini berkontraksi dan mendatar sehingga rongga dada membesar dan udara masuk ke paru-paru' },
      { id: 'B', text: 'Trakea; otot ini memompa darah menuju seluruh pembuluh darah kapiler di kaki' },
      { id: 'C', text: 'Alveolus; otot ini menyimpan cadangan makanan agar tubuh tetap kuat berlari' },
      { id: 'D', text: 'Vena pulmonalis; otot ini mengunci rongga dada agar udara tidak dapat masuk' },
    ],
    correctAnswer: 'A',
    explanation:
      'Otot berbentuk kubah di bawah paru-paru adalah diafragma. Ketika kita menarik napas (inspirasi), diafragma berkontraksi dan bergerak turun/mendatar sehingga volume rongga dada membesar, tekanan udara turun, dan oksigen masuk ke paru-paru.',
  },
  {
    id: 11,
    type: 'pg',
    elemen: 'Sistem Tubuh dan Kesehatan',
    topic: 'Hubungan Jantung, Paru-Paru, & Pembuluh Darah',
    difficulty: 'Sedang',
    text: 'Ketika siswa melakukan lari bolak-balik (shuttle run) dengan cepat, denyut jantung terasa berdebar jauh lebih kencang dan pernapasan menjadi lebih cepat. Hubungan kerja sama antara paru-paru, jantung, dan pembuluh darah pada kondisi tersebut adalah...',
    options: [
      { id: 'A', text: 'Paru-paru menghentikan pasokan oksigen agar otot kaki beristirahat sejenak' },
      { id: 'B', text: 'Paru-paru menyerap lebih banyak oksigen, lalu jantung memompa darah kaya oksigen lebih cepat melalui pembuluh darah ke otot yang bekerja' },
      { id: 'C', text: 'Pembuluh darah menutup alirannya supaya panas tubuh tidak keluar dari kulit' },
      { id: 'D', text: 'Jantung berhenti berdetak sejenak setiap kali kaki melangkah agar energi tetap hemat' },
    ],
    correctAnswer: 'B',
    explanation:
      'Saat beraktivitas fisik, otot membutuhkan lebih banyak energi dan oksigen. Paru-paru mempercepat pengambilan oksigen dan pembuangan karbon dioksida, sementara jantung berdetak lebih cepat memompa darah berisi oksigen lewat pembuluh darah ke seluruh otot aktif.',
  },
  {
    id: 12,
    type: 'pg',
    elemen: 'Sistem Tubuh dan Kesehatan',
    topic: 'Manfaat Aktivitas Fisik pada Sistem Kardiorespirasi',
    difficulty: 'Sukar',
    text: 'Dua siswa kelas VI, Bagus dan Doni, memiliki usia dan tinggi badan yang sama. Bagus rutin berolahraga renang dan joging 4 kali seminggu, sedangkan Doni jarang berolahraga. Setelah keduanya berjalan cepat menaiki tangga lantai 3 sekolah, Bagus tampak tetap bugar dengan napas teratur sedangkan Doni terengah-engah. Penyebab fisiologis utama kondisi Bagus adalah...',
    options: [
      { id: 'A', text: 'Otot jantung Bagus lebih terlatih dan kuat memompa darah lebih banyak dalam setiap detakan serta kapasitas paru-parunya lebih efisien' },
      { id: 'B', text: 'Pembuluh darah Bagus lebih sempit sehingga aliran darah tidak perlu melewati jantung' },
      { id: 'C', text: 'Paru-paru Bagus tidak membutuhkan oksigen saat melakukan aktivitas menaiki tangga' },
      { id: 'D', text: 'Jumlah tulang rusuk Bagus lebih banyak dibandingkan siswa yang jarang berolahraga' },
    ],
    correctAnswer: 'A',
    explanation:
      'Latihan kardiorespirasi yang teratur memperkuat otot jantung (miokardium) sehingga volume darah yang dipompa per detak lebih besar dan paru-paru lebih efisien menyerap oksigen. Akibatnya, tubuh tidak mudah kelelahan saat beraktivitas.',
  },

  // LINGKUP 5: Pola Hidup Sehat dan Gizi Seimbang (3 PG)
  {
    id: 13,
    type: 'pg',
    elemen: 'Pola Hidup Sehat dan Gizi Seimbang',
    topic: 'Fungsi Zat Gizi Makanan',
    difficulty: 'Mudah',
    text: 'Sebelum mengikuti kegiatan praktik olahraga lari estafet di sekolah, siswa dianjurkan mengonsumsi sarapan bergizi seimbang yang mengandung karbohidrat kompleks (seperti nasi, roti gandum, atau ubi) serta protein (seperti telur atau tempe). Fungsi utama karbohidrat bagi tubuh saat berolahraga adalah...',
    options: [
      { id: 'A', text: 'Sebagai sumber energi utama agar otot bertenaga saat bergerak aktif' },
      { id: 'B', text: 'Sebagai pengganti air minum saat tubuh mengeluarkan keringat' },
      { id: 'C', text: 'Sebagai obat pereda nyeri bila terjadi luka gores di lapangan' },
      { id: 'D', text: 'Sebagai zat pewarna alami yang memperkuat warna kulit tubuh' },
    ],
    correctAnswer: 'A',
    explanation:
      'Karbohidrat adalah sumber energi utama tubuh dan otak untuk melakukan aktivitas sehari-hari maupun berolahraga, sedangkan protein berperan membangun dan memperbaiki jaringan otot serta sel tubuh.',
  },
  {
    id: 14,
    type: 'pg',
    elemen: 'Pola Hidup Sehat dan Gizi Seimbang',
    topic: 'Informasi Nilai Gizi & Dampak Gula Berlebihan',
    difficulty: 'Sedang',
    text: 'Putri membaca label Informasi Nilai Gizi pada sebotol minuman teh kemasan berukuran 500 ml. Tertulis keterangan "Takaran saji: 250 ml (2 sajian per kemasan)" dan "Gula: 18 gram per sajian". Jika Putri meminum habis satu botol tersebut sekaligus, lalu ditambah jajanan manis lainnya, dampak kesehatan yang perlu diwaspadai dari kebiasaan konsumsi gula berlebih setiap hari adalah...',
    options: [
      { id: 'A', text: 'Meningkatkan kekuatan gigi dan menurunkan berat badan secara drastis' },
      { id: 'B', text: 'Memicu kerusakan gigi (karies), kenaikan berat badan berlebih (obesitas), dan risiko penyakit diabetes di kemudian hari' },
      { id: 'C', text: 'Membantu tubuh lebih cepat tidur nyenyak dan menyembuhkan cedera otot' },
      { id: 'D', text: 'Menurunkan tekanan darah dan menggantikan seluruh kebutuhan vitamin harian' },
    ],
    correctAnswer: 'B',
    explanation:
      'Jika 1 sajian (250 ml) mengandung 18 g gula, maka 1 botol penuh (2 sajian = 500 ml) mengandung 36 g gula—hampir memenuhi atau melebihi batas anjuran gula harian anak. Konsumsi gula berlebih rutin berisiko menyebabkan gigi berlubang, obesitas, dan gangguan metabolisme (diabetes).',
  },
  {
    id: 15,
    type: 'pg',
    elemen: 'Pola Hidup Sehat dan Gizi Seimbang',
    topic: 'Kebutuhan Tidur dan Hidrasi Tubuh',
    difficulty: 'Mudah',
    text: 'Anak usia sekolah dasar (6–12 tahun) membutuhkan waktu tidur malam yang cukup sekitar 9 hingga 11 jam setiap hari serta asupan cairan yang memadai. Kebiasaan minum air putih yang cukup sebelum dan sesudah berolahraga bertujuan untuk...',
    options: [
      { id: 'A', text: 'Mencegah dehidrasi dan menjaga suhu tubuh tetap stabil setelah berkeringat' },
      { id: 'B', text: 'Membuat perut terasa kenyang seharian sehingga tidak perlu makan nasi dan sayur' },
      { id: 'C', text: 'Menggantikan waktu tidur malam agar siswa bisa begadang bermain gim' },
      { id: 'D', text: 'Menghilangkan kebutuhan pemanasan sebelum melaksanakan aktivitas olahraga' },
    ],
    correctAnswer: 'A',
    explanation:
      'Saat beraktivitas fisik, tubuh kehilangan cairan dan elektrolit melalui keringat. Minum air putih yang cukup mencegah dehidrasi (kekurangan cairan), menjaga sirkulasi darah lancar, serta membantu mengatur suhu tubuh.',
  },

  // LINGKUP 6: Cedera dan Pertolongan Pertama (3 PG)
  {
    id: 16,
    type: 'pg',
    elemen: 'Cedera dan Pertolongan Pertama',
    topic: 'Pengenalan Jenis dan Tanda Cedera',
    difficulty: 'Mudah',
    text: 'Saat bermain bulu tangkis, pergelangan kaki Adi salah tumpuan ketika mendarat setelah melompat. Bagian mata kaki Adi tampak membengkak, terasa nyeri saat disentuh atau digerakkan, dan kulit di sekitarnya tampak kemerahan. Jenis cedera yang paling mungkin dialami Adi adalah...',
    options: [
      { id: 'A', text: 'Terkilir atau keseleo (sprain) pada sendi pergelangan kaki' },
      { id: 'B', text: 'Luka bakar derajat ringan akibat gesekan sinar matahari' },
      { id: 'C', text: 'Dehidrasi berat akibat kurang minum air putih' },
      { id: 'D', text: 'Mimisan pada saluran pernapasan bagian atas' },
    ],
    correctAnswer: 'A',
    explanation:
      'Salah tumpuan saat mendarat yang menimbulkan nyeri, pembengkakan, kemerahan/memar, dan keterbatasan gerak di sekitar sendi merupakan tanda khas cedera terkilir/keseleo (sprain) pada ligamen sendi.',
  },
  {
    id: 17,
    type: 'pg',
    elemen: 'Cedera dan Pertolongan Pertama',
    topic: 'Pertolongan Pertama Cedera Ringan (Luka & Mimisan)',
    difficulty: 'Sedang',
    text: 'Ketika latihan lari di halaman sekolah, temanmu mengalami mimisan (keluar darah dari hidung) karena udara yang sangat terik. Tindakan pertolongan pertama yang paling tepat dilakukan untuk menolong temanmu tersebut adalah...',
    options: [
      { id: 'A', text: 'Menyuruhnya mendongakkan kepala ke atas sambil tiduran telentang agar darah masuk kembali' },
      { id: 'B', text: 'Mendudukkannya dengan posisi badan dan kepala sedikit condong ke depan, lalu memencet bagian cuping hidung lunak selama 5–10 menit sambil bernapas lewat mulut' },
      { id: 'C', text: 'Menyuruhnya terus berlari mengelilingi lapangan agar peredaran darah lancar' },
      { id: 'D', text: 'Mengompres bagian telapak kakinya menggunakan air panas selama setengah jam' },
    ],
    correctAnswer: 'B',
    explanation:
      'Saat mimisan, kepala TIDAK boleh didongakkan ke belakang karena darah bisa mengalir ke tenggorokan dan menyebabkan tersedak/muntah. Posisi yang benar adalah duduk, condongkan tubuh sedikit ke depan, pencet cuping hidung lunak selama 5–10 menit, dan bernapas lewat mulut.',
  },
  {
    id: 18,
    type: 'pg',
    elemen: 'Cedera dan Pertolongan Pertama',
    topic: 'Penanganan Kondisi Darurat Medis',
    difficulty: 'Sukar',
    text: 'Pada saat pertandingan persahabatan sepak bola, terjadi benturan keras antara dua pemain. Salah satu pemain terjatuh, lengannya tampak bengkok tidak wajar (berubah bentuk), nyeri hebat tidak tertahankan, serta ia sempat pingsan beberapa detik. Tindakan paling tepat dan aman yang harus segera dilakukan adalah...',
    options: [
      { id: 'A', text: 'Menarik dan meluruskan paksa lengan pemain tersebut agar kembali seperti semula' },
      { id: 'B', text: 'Mengoleskan balsem panas lalu menyuruhnya melanjutkan pertandingan setelah sadar' },
      { id: 'C', text: 'Tidak memindahkan atau memaksa menggerakkan lengan yang cedera, mengamankan posisi korban, serta segera menghubungi guru/UKS dan tenaga kesehatan (Puskesmas/IGD)' },
      { id: 'D', text: 'Mengurut bagian lengan yang bengkok sekuat tenaga selama 15 menit' },
    ],
    correctAnswer: 'C',
    explanation:
      'Perubahan bentuk tulang (deformitas), nyeri hebat, dan penurunan kesadaran/pingsan merupakan kondisi darurat yang dicurigai patah tulang atau cedera kepala. Dilarang menarik, mengurut, atau menggerakkan bagian cedera secara paksa; segera minta bantuan tenaga medis profesional.',
  },

  // =========================================================================
  // --- PILIHAN GANDA KOMPLEKS / PGK (3 SOAL: NO. 19 s.d. 21) ---
  // Ketentuan: Kemungkinan lebih dari 1 jawaban benar, setiap soal memiliki 3 pilihan jawaban
  // =========================================================================
  {
    id: 19,
    type: 'pgk',
    elemen: 'Gerak Dasar dan Konsep Gerak',
    topic: 'Gerak Manipulatif & Keterhubungan Gerak',
    difficulty: 'Sedang',
    text: 'Dalam permainan bola voli mini, setiap pemain memadukan gerak dasar serta konsep usaha dan keterhubungan dengan rekan maupun alat. Pilihlah SEMUA pernyataan yang BENAR berikut ini! (Pilihan benar bisa lebih dari satu)',
    options: [
      {
        id: 'A',
        text: 'Gerakan memukul bola menggunakan kedua lengan (passing bawah) dan servis termasuk gerak dasar manipulatif karena mengendalikan benda/bola.',
      },
      {
        id: 'B',
        text: 'Menekuk kedua lutut dan meluruskan lengan di tempat sebelum bola datang merupakan contoh kombinasi gerak lokomotor berpindah tempat.',
      },
      {
        id: 'C',
        text: 'Mengatur kuat atau lemahnya ayunan lengan saat mengoper bola kepada teman merupakan penerapan konsep usaha agar bola tepat sasaran.',
      },
    ],
    correctAnswer: ['A', 'C'],
    explanation:
      '• Opsi A BENAR: Passing bawah dan servis melibatkan pengendalian bola sehingga termasuk gerak manipulatif.\n• Opsi B SALAH: Menekuk lutut dan meluruskan lengan di tempat tanpa berpindah tempat adalah gerak nonlokomotor, bukan lokomotor.\n• Opsi C BENAR: Mengatur besar-kecilnya tenaga (kuat/lemah) agar operan tepat ke teman adalah penerapan konsep usaha dan keterhubungan.',
  },
  {
    id: 20,
    type: 'pgk',
    elemen: 'Strategi dan Taktik Permainan',
    topic: 'Strategi Permainan & Modifikasi Inklusif',
    difficulty: 'Sukar',
    text: 'Sebuah tim kelas VI sedang merancang strategi permainan bola tangan yang adil, efektif, dan inklusif untuk semua anggota kelas. Manakah dari pernyataan-pernyataan berikut yang bernilai BENAR? (Pilihan benar bisa lebih dari satu)',
    options: [
      {
        id: 'A',
        text: 'Dalam taktik menyerang, pemain yang tidak memegang bola sebaiknya aktif bergerak mencari ruang kosong agar mudah menerima operan dari teman.',
      },
      {
        id: 'B',
        text: 'Untuk mewujudkan permainan yang inklusif, guru dan siswa dapat memodifikasi aturan seperti menggunakan bola yang lebih lunak atau mewajibkan minimal 3 operan antarteman sebelum mencetak gol.',
      },
      {
        id: 'C',
        text: 'Dalam permainan yang menjunjung sportivitas, pemain diperbolehkan menertawakan lawan yang gagal mencetak gol demi menjatuhkan mental bertandingnya.',
      },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      '• Opsi A BENAR: Bergerak mencari ruang kosong (tanpa bola) adalah inti taktik penyerangan permainan invasi.\n• Opsi B BENAR: Bola lunak dan aturan operan minimal membuat permainan lebih aman dan melibatkan seluruh pemain (inklusif).\n• Opsi C SALAH: Mengejek atau menertawakan lawan melanggar nilai sportivitas dan rasa hormat.',
  },
  {
    id: 21,
    type: 'pgk',
    elemen: 'Pola Hidup Sehat dan Gizi Seimbang',
    topic: 'Prinsip Gizi Seimbang (Isi Piringku)',
    difficulty: 'Sedang',
    imageUrl: imgIsiPiringku,
    imageCaption: 'Ilustrasi susunan porsi makan seimbang "Isi Piringku" dan minuman pendamping',
    text: 'Perhatikan gambar piring makanan bergizi seimbang ("Isi Piringku") di atas! Berdasarkan komposisi makanan dan minuman pada gambar tersebut, pilihlah SEMUA pernyataan yang BENAR! (Pilihan benar bisa lebih dari satu)',
    options: [
      {
        id: 'A',
        text: 'Sayuran dan buah-buahan secara bersama-sama mengisi setengah (1/2) bagian piring sebagai sumber vitamin, mineral, dan serat pangan.',
      },
      {
        id: 'B',
        text: 'Lauk-pauk berupa ikan dan tempe berfungsi menyediakan protein hewani dan nabati untuk pertumbuhan serta pemulihan jaringan otot.',
      },
      {
        id: 'C',
        text: 'Minuman pendamping yang terlihat di sebelah piring adalah minuman kemasan tinggi gula untuk mempercepat rasa kenyang.',
      },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      '• Opsi A BENAR: Sesuai pedoman Isi Piringku, setengah bagian piring diisi sayur dan buah-buahan, sedangkan setengah lainnya diisi makanan pokok (nasi) dan lauk-pauk.\n• Opsi B BENAR: Ikan (protein hewani) dan tempe (protein nabati) sangat baik untuk pertumbuhan anak usia SD.\n• Opsi C SALAH: Pada gambar terdapat segelas air putih bening, bukan minuman kemasan tinggi gula.',
  },

  // =========================================================================
  // --- PILIHAN GANDA KOMPLEKS KATEGORI / BENAR-SALAH (9 SOAL: NO. 22 s.d. 30) ---
  // Ketentuan: Setiap soal memiliki 3 deskripsi pernyataan Benar / Salah
  // =========================================================================

  // LINGKUP 1: Gerak Dasar dan Konsep Gerak
  {
    id: 22,
    type: 'pgk_kategori',
    elemen: 'Gerak Dasar dan Konsep Gerak',
    topic: 'Identifikasi Gerak Dasar & Konsep Gerak',
    difficulty: 'Sedang',
    text: 'Siswa kelas VI sedang mengikuti aktivitas gerak senam ketangkasan dan permainan lempar tangkap bola di halaman sekolah. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Gerakan berjalan jinjit di atas garis lurus, berlari zig-zag, dan meloncat melewati rintangan termasuk kelompok gerak lokomotor.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Gerakan membungkukkan badan, mengayun lengan di tempat, dan memutar persendian bahu termasuk kelompok gerak manipulatif.',
        correctAnswer: false,
      },
      {
        id: 's3',
        text: 'Dalam konsep keterhubungan, dua siswa yang saling berhadapan saat melakukan latihan oper-tangkap bola harus menyesuaikan arah dan waktu lemparan.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Berjalan, berlari, dan meloncat adalah gerak berpindah tempat (lokomotor) -> BENAR.\n2. Membungkuk, mengayun, dan memutar di tempat tanpa alat adalah gerak nonlokomotor, bukan manipulatif -> SALAH.\n3. Keterhubungan (relationships) mengatur keselarasan gerak dengan orang lain atau objek -> BENAR.',
  },

  // LINGKUP 2: Strategi dan Taktik Permainan
  {
    id: 23,
    type: 'pgk_kategori',
    elemen: 'Strategi dan Taktik Permainan',
    topic: 'Taktik Permainan Net & Nilai Sportivitas',
    difficulty: 'Sedang',
    text: 'Dalam permainan net seperti bulu tangkis atau bola voli mini, pemain perlu menerapkan taktik penempatan bola sekaligus menjunjung nilai sportivitas. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Mengarahkan pukulan bola ke sudut lapangan lawan yang kosong dan jauh dari jangkauan lawan merupakan contoh taktik penyerangan yang efektif.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Sikap sportivitas ditunjukkan dengan mengakui bola keluar apabila memang jatuh di luar garis lapangan meskipun wasit tidak melihatnya dengan jelas.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Dalam permainan ganda, kedua pemain sebaiknya tidak saling berkomunikasi agar lawan bingung menebak siapa yang mengambil bola.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Mengarahkan bola ke area kosong lawan adalah taktik penyerangan permainan net -> BENAR.\n2. Kejujuran (fair play) adalah wujud utama sportivitas -> BENAR.\n3. Komunikasi antarrekan ganda justru sangat penting agar tidak bertabrakan atau membiarkan bola jatuh di tengah -> SALAH.',
  },

  // LINGKUP 3: Kebugaran Jasmani (2 soal Kategori: No. 24 & 25)
  {
    id: 24,
    type: 'pgk_kategori',
    elemen: 'Kebugaran Jasmani',
    topic: 'Komponen Kebugaran & Jenis Latihan',
    difficulty: 'Mudah',
    text: 'Guru PJOK menyiapkan tiga pos latihan kebugaran jasmani di halaman sekolah untuk melatih kekuatan, daya tahan, dan kelenturan siswa. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Latihan push-up dan sit-up secara teratur bermanfaat untuk meningkatkan komponen kekuatan dan daya tahan otot.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Latihan peregangan otot paha dan punggung secara perlahan bermanfaat untuk meningkatkan fleksibilitas (kelenturan) persendian tubuh.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Pemanasan sebelum latihan inti bertujuan untuk mempercepat terjadinya kram otot dan menurunkan suhu tubuh.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Push-up melatih otot lengan/dada dan sit-up melatih otot perut (kekuatan/daya tahan otot) -> BENAR.\n2. Peregangan meningkatkan kelenturan (fleksibilitas) otot dan sendi -> BENAR.\n3. Pemanasan menaikkan suhu tubuh bertahap, melancarkan aliran darah, dan mencegah cedera/kram otot -> SALAH.',
  },
  {
    id: 25,
    type: 'pgk_kategori',
    elemen: 'Kebugaran Jasmani',
    topic: 'Intensitas Aktivitas Fisik & Gaya Hidup Aktif',
    difficulty: 'Sukar',
    text: 'Organisasi kesehatan menganjurkan anak usia 5–17 tahun untuk bergerak aktif minimal 60 menit setiap hari dengan kombinasi aktivitas intensitas sedang hingga berat. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Aktivitas berjalan kaki ke sekolah, menyapu halaman, dan bersepeda santai termasuk contoh penerapan gaya hidup aktif sehari-hari.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Pada aktivitas fisik intensitas berat seperti lari cepat (sprint), seseorang hanya mampu mengucapkan beberapa kata saja karena napas sangat terengah-engah.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Aktivitas fisik selama 60 menit per hari harus dilakukan sekaligus tanpa jeda istirahat dan tidak boleh dibagi menjadi beberapa sesi pendek.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Jalan kaki, membantu pekerjaan rumah, dan bersepeda merupakan bagian gaya hidup aktif -> BENAR.\n2. Ciri tes bicara intensitas berat adalah napas dalam/cepat sehingga sulit berbicara lebih dari beberapa kata -> BENAR.\n3. Total 60 menit sehari dapat diakumulasikan dari beberapa sesi aktivitas fisik (misal pagi 20 menit, siang 20 menit, sore 20 menit) -> SALAH.',
  },

  // LINGKUP 4: Sistem Tubuh dan Kesehatan (2 soal Kategori: No. 26 & 27)
  {
    id: 26,
    type: 'pgk_kategori',
    elemen: 'Sistem Tubuh dan Kesehatan',
    topic: 'Fungsi Jantung, Pembuluh Darah, & Paru-Paru',
    difficulty: 'Sedang',
    text: 'Sistem peredaran darah dan sistem pernapasan bekerja saling terhubung tanpa henti untuk menjaga seluruh sel tubuh tetap hidup dan bertenaga. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Jantung berfungsi sebagai organ pemompa darah sehingga darah dapat mengalir ke paru-paru dan ke seluruh jaringan tubuh.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Pembuluh darah arteri (nadi) berperan mengalirkan darah keluar dari jantung menuju organ-organ tubuh, sedangkan vena mengembalikan darah ke jantung.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Di dalam paru-paru, tubuh menyerap gas karbon dioksida dari udara luar dan membuang oksigen keluar melalui hidung.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Jantung memompa darah dalam sistem peredaran darah kecil dan besar -> BENAR.\n2. Arteri membawa darah menjauhi/keluar dari jantung, vena membawa darah kembali ke jantung -> BENAR.\n3. Di alveolus paru-paru terjadi kebalikannya: tubuh menyerap oksigen (O₂) dan membuang karbon dioksida (CO₂) -> SALAH.',
  },
  {
    id: 27,
    type: 'pgk_kategori',
    elemen: 'Sistem Tubuh dan Kesehatan',
    topic: 'Mekanisme Diafragma & Respons Tubuh saat Olahraga',
    difficulty: 'Sukar',
    text: 'Saat mengikuti pelajaran PJOK tentang pernapasan perut dan kebugaran kardiovaskular, siswa mengukur denyut nadi istirahat lalu membandingkannya setelah senam aerobik selama 15 menit. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Ketika kita menghembuskan napas keluar (ekspirasi), otot diafragma berelaksasi dan kembali melengkung ke atas sehingga udara terdorong keluar dari paru-paru.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Denyut nadi dapat diraba pada pergelangan tangan (bagian dalam sejajar ibu jari) maupun di sisi leher untuk memantau kerja jantung saat berolahraga.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Kebiasaan berolahraga teratur justru membuat pembuluh darah mudah tersumbat dan melemahkan kekuatan otot jantung.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Saat ekspirasi, diafragma relaksasi melengkung ke atas mengecilkan rongga dada sehingga udara keluar -> BENAR.\n2. Titik nadi radialis (pergelangan tangan) dan karotis (leher) adalah cara standar mengukur denyut nadi -> BENAR.\n3. Olahraga teratur menjaga elastisitas pembuluh darah, mencegah sumbatan lemak, dan memperkuat otot jantung -> SALAH.',
  },

  // LINGKUP 5: Pola Hidup Sehat dan Gizi Seimbang
  {
    id: 28,
    type: 'pgk_kategori',
    elemen: 'Pola Hidup Sehat dan Gizi Seimbang',
    topic: 'Gizi Seimbang, Label Kemasan, & Kebiasaan Tidur',
    difficulty: 'Sedang',
    text: 'Menerapkan pola hidup sehat tidak hanya melalui olahraga, tetapi juga pengaturan makanan bergizi, kecukupan tidur, serta bijak memilih jajanan kemasan. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Memeriksa tanggal kedaluwarsa serta informasi nilai gizi (seperti kadar gula, garam, dan lemak) sebelum membeli makanan kemasan merupakan kebiasaan sehat yang baik.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Tidur malam yang cukup dan berkualitas bagi siswa kelas VI membantu proses pertumbuhan tubuh, pemulihan otot setelah berolahraga, dan menjaga konsentrasi belajar.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Melewatkan sarapan pagi sebelum pelajaran olahraga di sekolah akan membuat tubuh lebih berenergi dan terhindar dari rasa pusing.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Membaca label kemasan membantu mengontrol asupan gula/garam/lemak serta memastikan keamanan pangan -> BENAR.\n2. Tidur cukup (9–11 jam) penting untuk hormon pertumbuhan, pemulihan fisik, dan daya ingat -> BENAR.\n3. Melewatkan sarapan justru membuat tubuh kekurangan glukosa sehingga berisiko lemas, pusing, dan sulit berkonsentrasi saat olahraga -> SALAH.',
  },

  // LINGKUP 6: Cedera dan Pertolongan Pertama (2 soal Kategori: No. 29 & 30)
  {
    id: 29,
    type: 'pgk_kategori',
    elemen: 'Cedera dan Pertolongan Pertama',
    topic: 'Prinsip Pertolongan Pertama Metode RICE',
    difficulty: 'Sedang',
    imageUrl: imgPertolonganRice,
    imageCaption: 'Ilustrasi 4 langkah pertolongan pertama cedera pergelangan kaki metode RICE',
    text: 'Perhatikan empat panel gambar pertolongan pertama cedera pergelangan kaki terkilir menggunakan metode R-I-C-E (Rest, Ice, Compression, Elevation) di atas! Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Langkah Rest (panel kiri atas) dilakukan dengan segera menghentikan aktivitas olahraga dan mengistirahatkan kaki yang cedera agar tidak bertambah parah.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Langkah Ice (panel kanan atas) dilakukan dengan mengompres area cedera menggunakan kantong es yang dibalut kain atau handuk selama 15–20 menit untuk mengurangi bengkak dan nyeri.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Langkah Elevation (panel kanan bawah) bertujuan memposisikan kaki yang cedera lebih rendah daripada lantai agar pembengkakan cepat membesar.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Rest = menghentikan aktivitas dan mengistirahatkan bagian tubuh yang cedera -> BENAR.\n2. Ice = kompres dingin menggunakan es yang dibungkus kain (agar tidak melukai kulit) guna meredakan bengkak dan nyeri -> BENAR.\n3. Elevation = meninggikan bagian yang cedera di atas bantal lebih tinggi daripada posisi jantung untuk mengurangi penumpukan cairan/bengkak, bukan merendahkannya -> SALAH.',
  },
  {
    id: 30,
    type: 'pgk_kategori',
    elemen: 'Cedera dan Pertolongan Pertama',
    topic: 'Penanganan Kram, Luka Ringan, & Kondisi Darurat',
    difficulty: 'Sukar',
    text: 'Saat kegiatan classmeeting olahraga di sekolah, siswa perlu mengetahui tindakan yang aman dan tindakan yang harus dihindari ketika menolong teman yang cedera. Tentukan kebenaran dari masing-masing pernyataan berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Jika seorang siswa mengalami luka lecet ringan akibat terjatuh di lapangan, langkah awal yang tepat adalah mencuci luka menggunakan air bersih mengalir sebelum diberi antiseptik.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Apabila mengalami kram otot betis saat berenang atau berlari, pertolongan yang tepat adalah menghentikan aktivitas lalu meregangkan otot betis secara perlahan dan memberi minum air yang cukup.',
        correctAnswer: true,
      },
      {
        id: 's3',
        text: 'Jika seseorang mengalami memar dan bengkak akibat benturan yang baru saja terjadi, tindakan terbaik adalah langsung mengurutnya dengan keras dan mengompresnya dengan air sangat panas.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Membersihkan luka lecet dengan air bersih mengalir membuang kotoran/pasir untuk mencegah infeksi -> BENAR.\n2. Kram otot ditangani dengan berhenti, peregangan perlahan (gentle stretching), dan rehidrasi -> BENAR.\n3. Memar/keseleo baru (fase akut 24–48 jam pertama) tidak boleh diurut keras atau dikompres panas karena dapat memperparah perdarahan jaringan dan pembengkakan -> SALAH.',
  },
];
