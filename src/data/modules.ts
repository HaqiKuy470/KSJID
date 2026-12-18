export type ModuleKey =
  | "CTRL_UI"
  | "CTRL_IN"
  | "CTRL_QC"
  | "CTRL_WG"
  | "CTRL_SO"
  | "CTRL_ST"
  | "CTRL_CT"
  | "CTRL_PW";

export type ModuleInfo = {
  key: ModuleKey;
  no: number;
  name: string;
  short: string;
  role: string;
  steps: string[];
  parts: string[];
  facts: { label: string; value: string }[];
  /** Offset of this module in the exploded view, in model space (Y up, +Z = front). */
  explode: [number, number, number];
};

export const SHELL_KEY = "CTRL_S";

export const MODULES: ModuleInfo[] = [
  {
    key: "CTRL_UI",
    no: 1,
    name: "Antarmuka Pengguna",
    short: "Mengenali penyetor dan menampilkan hasil uji.",
    role: "Penyetor masuk dengan QR akunnya, dituntun layar, lalu langsung melihat grade dan nilai setorannya.",
    steps: [
      "Penyetor memindai QR akun dari aplikasi di pemindai sebelah layar.",
      "Layar menuntun langkah: buka tutup, tuang minyak, tekan tombol mulai.",
      "Setelah uji selesai, LED menyala hijau (grade A), kuning (grade B) atau merah (ditolak).",
      "Layar menampilkan volume, grade dan nilai rupiah yang masuk ke akun.",
    ],
    parts: ["Layar sentuh 10 inci", "Pemindai QR", "Tombol mulai", "3 LED grade A / B / X"],
    facts: [
      { label: "Identitas", value: "ID akun di-hash" },
      { label: "Hasil", value: "A, B atau tolak" },
    ],
    explode: [-0.15, 0.22, 0.45],
  },
  {
    key: "CTRL_IN",
    no: 2,
    name: "Penerimaan & Penyaringan",
    short: "Menerima minyak dan menahan kotoran kasar.",
    role: "Minyak dituang lewat corong; saringan menahan remah gorengan, katup dosis melepas jumlah yang sama setiap siklus.",
    steps: [
      "Tutup kuning di atas kotak dibuka, minyak dituang ke corong stainless.",
      "Saringan kasar menahan remah gorengan dan kotoran padat.",
      "Katup dosis solenoid melepas ±1 L ke ruang uji, supaya setiap pengukuran memakai volume yang sama.",
      "Sisa minyak menunggu di corong untuk siklus berikutnya.",
    ],
    parts: ["Tutup berengsel", "Corong stainless Ø230 mm", "Saringan kasar", "Katup dosis solenoid"],
    facts: [
      { label: "Dosis", value: "±1 L / siklus" },
      { label: "Bukaan corong", value: "Ø230 mm" },
    ],
    explode: [0, 0.55, 0],
  },
  {
    key: "CTRL_QC",
    no: 3,
    name: "Uji Mutu Minyak",
    short: "Membuktikan isi minyak sebelum diterima.",
    role: "Inti alat ini: tiga sensor membaca \u201Csidik jari\u201D minyak untuk mengenali air, oli bekas atau minyak baru yang dicampurkan.",
    steps: [
      "Probe kapasitif interdigital mengukur konstanta dielektrik. Minyak goreng hanya sekitar 2–4, air sekitar 80, jadi sedikit air langsung menggeser bacaan.",
      "Sensor warna membaca kegelapan minyak; oli bekas yang hitam pekat langsung terlihat.",
      "Sensor suhu mengoreksi bacaan, karena dielektrik berubah mengikuti suhu.",
      "Gabungan bacaan diklasifikasi dengan decision tree di ESP32 menjadi grade A, grade B atau ditolak.",
    ],
    parts: [
      "Ruang uji kaca Ø120×160 mm",
      "Probe dielektrik PCB berlapis ENIG",
      "Sensor warna TCS34725",
      "Sensor suhu DS18B20",
      "LED cahaya pembanding",
    ],
    facts: [
      { label: "Dielektrik minyak", value: "≈ 2–4" },
      { label: "Dielektrik air", value: "≈ 80" },
      { label: "Kalibrasi", value: "minyak sawit" },
    ],
    explode: [0, 0.33, 0],
  },
  {
    key: "CTRL_WG",
    no: 4,
    name: "Penimbangan",
    short: "Mengukur berat dan massa jenis setoran.",
    role: "Ruang uji duduk di atas timbangan, sehingga berat dosis dan massa jenisnya ikut menjadi bagian dari sidik jari minyak.",
    steps: [
      "Ruang uji ditopang penuh oleh platform di atas load cell 5 kg.",
      "Modul HX711 membaca load cell dan mengirim berat ke pengendali.",
      "Berat dibagi volume dosis menghasilkan massa jenis.",
      "Air lebih berat dari minyak, jadi campuran air ikut menaikkan massa jenis.",
    ],
    parts: ["Platform aluminium", "Load cell 5 kg", "Modul HX711", "Blok dudukan di atas rel"],
    facts: [
      { label: "Kapasitas", value: "5 kg" },
      { label: "Keluaran", value: "berat + massa jenis" },
    ],
    explode: [0, 0.15, 0],
  },
  {
    key: "CTRL_SO",
    no: 5,
    name: "Pemilahan Aliran",
    short: "Mengalirkan minyak ke tangki sesuai grade.",
    role: "Setelah grade diputuskan, minyak dialirkan ke tangki yang benar, termasuk minyak tolak yang tidak dibayar.",
    steps: [
      "Selang fleksibel menyambung ruang uji ke katup, supaya pipa tidak menarik timbangan.",
      "Katup bola bermotor membuka dan mengosongkan ruang uji.",
      "Servo memutar distributor ke salah satu dari tiga saluran keluar.",
      "Minyak mengalir lewat selang hijau (A), kuning (B) atau merah (tolak).",
    ],
    parts: ["Selang fleksibel", "Katup bola bermotor", "Distributor putar + servo", "3 selang ke tangki"],
    facts: [
      { label: "Jalur", value: "A / B / tolak" },
      { label: "Penggerak", value: "katup + servo" },
    ],
    explode: [0, 0, 0],
  },
  {
    key: "CTRL_ST",
    no: 6,
    name: "Penampungan",
    short: "Menyimpan minyak terpisah per grade.",
    role: "Tiga jeriken di balik pintu servis menampung minyak per grade sampai diangkut pengepul.",
    steps: [
      "Tangki A menampung minyak grade A, tangki B grade B.",
      "Minyak yang ditolak masuk tangki terpisah dan tidak dibayar.",
      "Baki tetesan di bawah tangki menahan tumpahan.",
      "Pengepul mengosongkan tangki lewat pintu servis; jumlahnya dicocokkan dengan catatan setoran.",
    ],
    parts: ["Tangki A ±32 L", "Tangki B ±24 L", "Tangki tolak ±13 L", "Baki tetesan"],
    facts: [
      { label: "Tangki A", value: "±32 L" },
      { label: "Tangki B", value: "±24 L" },
      { label: "Tolak", value: "±13 L" },
    ],
    explode: [0, -0.25, 0],
  },
  {
    key: "CTRL_CT",
    no: 7,
    name: "Kendali & Keamanan Data",
    short: "Memutuskan grade dan mengunci datanya.",
    role: "Otak kotak: menjalankan klasifikasi, menandatangani setiap catatan dengan chip keamanan, lalu mengirimnya ke blockchain.",
    steps: [
      "ESP32 membaca semua sensor dan menjalankan klasifikasi grade.",
      "Chip ATECC608 menandatangani setiap catatan, sehingga data palsu yang dikirim dari laptop ketahuan.",
      "Yang dicatat: ID kotak, waktu, ID penyetor yang di-hash, volume, grade dan hash data mentah sensor.",
      "Catatan dikirim lewat WiFi ke smart contract; modul microSD menyimpan salinan saat sinyal hilang.",
    ],
    parts: ["ESP32", "Secure element ATECC608", "Modul kapasitansi FDC1004", "RTC + microSD", "Antena WiFi"],
    facts: [
      { label: "Jaringan uji", value: "Polygon Amoy" },
      { label: "Data pribadi", value: "tidak on-chain" },
    ],
    explode: [0.45, 0.12, -0.3],
  },
  {
    key: "CTRL_PW",
    no: 8,
    name: "Catu Daya",
    short: "Menjaga kotak tetap menyala.",
    role: "Listrik PLN diturunkan ke 12 V untuk semua modul; baterai cadangan menjaga siklus yang sedang berjalan selesai dan datanya tersimpan.",
    steps: [
      "Soket AC dan saklar utama ada di panel belakang.",
      "PSU menurunkan 220 V AC menjadi 12 V DC untuk motor, katup dan pengendali.",
      "Saat listrik padam, baterai cadangan mengambil alih.",
      "Pengendali menyelesaikan siklus dan menyimpan data sebelum kotak berhenti.",
    ],
    parts: ["Soket AC + saklar", "PSU 12 V", "Baterai cadangan 12 V"],
    facts: [
      { label: "Masukan", value: "220 V AC" },
      { label: "Sistem", value: "12 V DC" },
    ],
    explode: [-0.72, -0.12, 0.12],
  },
];

export const MODULE_BY_KEY = Object.fromEntries(MODULES.map((m) => [m.key, m])) as Record<ModuleKey, ModuleInfo>;
