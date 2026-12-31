import {
  MonitorSmartphone,
  Workflow,
  ServerCog,
  Database,
  Network,
  Stethoscope,
  MessagesSquare,
  UserCheck,
  Target,
  KeyRound,
  HeartHandshake,
  MessageCircle,
  FileText,
  Hammer,
  PackageCheck,
  LifeBuoy,
} from 'lucide-react'
import { CAREER_START_YEAR } from './experience.js'

// ============================================================
// Teks website versi BAHASA INDONESIA.
// Pasangannya content.en.js — setiap perubahan di sini harus dibuat juga di sana
// (susunan, id, dan jumlah isinya harus sama).
// ============================================================

// Judul tab & deskripsi halaman
export const META = {
  title: 'Dev Sys Bless — Sistem yang Membawa Berkah, Bukan Beban',
  description: `Dev Sys Bless: jasa aplikasi cross-platform (responsive web/PWA, mobile & desktop), otomasi, server & cloud, data & dashboard, serta aplikasi pemantau jaringan. Dikerjakan langsung oleh praktisi yang berkecimpung di dunia IT sejak ${CAREER_START_YEAR}, dijelaskan dengan bahasa sehari-hari.`,
}

// Teks tetap di tiap section (judul, tombol, label)
export const UI = {
  nav: {
    label: 'Navigasi utama',
    cta: 'Konsultasi Gratis',
    toLight: 'Ganti ke mode terang',
    toDark: 'Ganti ke mode gelap',
    menu: 'Buka menu',
    language: 'Pilih bahasa',
  },
  hero: {
    pill: 'Software · DevOps · Data',
    // Kata di `highlight` diberi warna gradasi
    title: { before: 'Sistem yang Membawa ', highlight: 'Berkah', after: ', Bukan Beban.' },
    sub: `Dev Sys Bless membantu usaha kecil hingga menengah merapikan urusan teknologi — dari aplikasi, otomasi, server, sampai data. Dijelaskan dengan bahasa sehari-hari, dikerjakan langsung oleh praktisi yang berkecimpung di dunia IT sejak ${CAREER_START_YEAR}.`,
    ctaPrimary: 'Ceritakan Masalah Anda',
    ctaSecondary: 'Saya butuh apa, ya?',
    assurances: ['Prototipe gratis', 'Bayar per tahap', 'Kode jadi milik Anda'],
    cardLabel: 'Contoh kondisi sistem yang sehat',
    cardName: 'status-usaha-anda',
    cardTitle: 'Begini rasanya kalau sistem Anda sehat:',
    cardFoot: 'Anda fokus jualan. Sistem bekerja diam-diam.',
  },
  finder: {
    eyebrow: 'Pernah mengalami ini?',
    title: 'Klik masalah yang paling mirip dengan Anda',
    lead: 'Tidak perlu tahu istilah teknisnya. Pilih saja, nanti kami tunjukkan solusinya.',
    solution: 'Solusinya:',
    firstStep: 'Langkah pertama yang bisa Anda lakukan',
    cta: 'Bahas masalah ini',
    empty: 'Pilih salah satu masalah di samping untuk melihat solusinya.',
  },
  services: {
    eyebrow: 'Layanan',
    title: 'Satu pintu, dari aplikasi sampai server',
    lead: 'Biasanya Anda perlu programmer, admin server, dan pengelola data yang berbeda-beda. Di sini, semuanya ditangani oleh satu orang yang memahami gambaran utuhnya.',
  },
  offers: {
    free: 'Gratis',
    packagesTitle: 'Kalau sudah cocok, ini gambaran paketnya',
    recommended: 'Direkomendasikan',
    from: 'mulai dari',
    noPrice: 'Estimasi tertulis sebelum mulai',
    cta: 'Minta usulan tertulis',
    workDays: 'Hari pengerjaan',
  },
  principles: {
    eyebrow: 'Yang membuat kami berbeda',
    title: 'Prinsip kerja B·L·E·S·S',
    lead: 'Nama usaha ini bukan sekadar nama. Setiap hurufnya adalah janji cara kami bekerja dengan Anda.',
  },
  vision: { eyebrow: 'Arah kami', title: 'Visi & Misi', vision: 'Visi', mission: 'Misi' },
  process: {
    eyebrow: 'Cara kerja',
    title: '5 langkah, tanpa ribet',
    lead: 'Anda selalu tahu sedang di tahap mana, apa yang dikerjakan, dan apa yang akan Anda terima.',
  },
  faq: { eyebrow: 'FAQ', title: 'Pertanyaan yang sering ditanyakan' },
  contact: {
    eyebrow: 'Konsultasi gratis',
    title: 'Ceritakan masalah Anda. Kami bantu terjemahkan jadi solusi.',
    lead: 'Tidak perlu menyiapkan dokumen teknis. Cukup ceritakan apa yang mengganggu usaha Anda hari ini — balasan berisi saran awal, tanpa kewajiban apa pun.',
    copyEmail: 'Salin alamat email',
    successTitle: 'Pesan terkirim!',
    // Alamat email pengunjung (tebal) disisipkan di antara dua kalimat ini
    successBefore: (name) => `Terima kasih, ${name}. Kami sudah menerima cerita Anda dan akan membalas ke `,
    successAfter: ' secepatnya.',
    sendAnother: 'Kirim pesan lain',
    optional: '(opsional)',
    name: 'Nama Anda',
    namePlaceholder: 'mis. Budi',
    email: 'Email',
    emailPlaceholder: 'nama@email.com',
    phone: 'Telepon / WA',
    phonePlaceholder: '08xx-xxxx-xxxx',
    business: 'Nama / jenis usaha',
    businessPlaceholder: 'mis. Toko bangunan, klinik, kafe',
    need: 'Yang Anda butuhkan',
    story: 'Ceritakan singkat masalahnya',
    storyPlaceholder: 'mis. Setiap akhir bulan admin kami butuh 3 hari untuk rekap penjualan dari 4 cabang…',
    or: 'Atau',
    viaEmailApp: 'kirim lewat aplikasi email',
    sending: 'Mengirim…',
    send: 'Kirim Pesan',
    sendByEmail: 'Kirim lewat Email',
    noteApi: 'Pesan langsung terkirim ke kami. Anda akan menerima email konfirmasi.',
    noteMailto: 'Tombol ini akan membuka aplikasi email Anda dengan pesan yang sudah tersusun.',
    mail: {
      subject: 'Konsultasi',
      hello: 'Halo',
      name: 'Nama',
      phone: 'Telepon / WA',
      business: 'Usaha',
      need: 'Kebutuhan',
      story: 'Cerita singkat',
    },
  },
  footer: {
    tagline: 'Sistem yang Membawa Berkah, Bukan Beban.',
    label: 'Navigasi footer',
    contact: 'Kontak',
    madeWith: 'Dibuat dengan sepenuh hati.',
  },
  whatsapp: 'Chat via WhatsApp',
}

// Pesan gagal, dipilih dari kode error di lib/api.js
export const ERRORS = {
  offline: 'Tidak bisa terhubung. Periksa koneksi internet Anda.',
  contactInvalid: 'Periksa kembali isian Anda, terutama alamat email.',
  contactLimit: 'Terlalu banyak pesan dari jaringan Anda. Silakan coba lagi sekitar satu jam lagi.',
  contactFailed: 'Pesan gagal terkirim. Silakan coba lagi sebentar lagi.',
  chatLimit: 'Batas pertanyaan sudah tercapai. Silakan coba lagi nanti atau pakai formulir kontak.',
  chatBusy: 'Asisten sedang sibuk. Coba lagi sebentar.',
}

// Ditampilkan bila backend aktif (pencatatan kunjungan & formulir lewat server)
export const PRIVACY_NOTE =
  'Website ini mencatat data kunjungan — alamat IP, perkiraan lokasi, serta jenis perangkat & browser — untuk statistik dan keamanan. Data Anda tidak dijual atau dibagikan ke pihak lain.'

export const NAV = [
  { href: '#layanan', label: 'Layanan' },
  { href: '#paket', label: 'Paket' },
  { href: '#prinsip', label: 'Prinsip' },
  { href: '#visi-misi', label: 'Visi & Misi' },
  { href: '#faq', label: 'FAQ' },
]

export const HERO_STATUS = [
  { text: 'Website & aplikasi online', note: 'dipantau 24 jam' },
  { text: 'Backup data otomatis', note: 'setiap malam' },
  { text: 'Laporan harian terkirim', note: 'tanpa diketik ulang' },
  { text: 'Stok barang selalu update', note: 'bisa dicek dari HP' },
]

export const SERVICES = [
  {
    id: 'aplikasi',
    icon: MonitorSmartphone,
    title: 'Aplikasi Sesuai Kebutuhan',
    plain:
      'Aplikasi Cross-Platform: Responsive Web (PWA), Mobile & Desktop — aplikasi yang mengikuti cara kerja usaha Anda, bukan Anda yang dipaksa mengikuti aplikasinya.',
    examples: [
      'Responsive web (PWA) & dashboard admin',
      'Aplikasi mobile (Android & iOS)',
      'Aplikasi desktop (Windows)',
      'Kasir, stok, pemesanan & absensi',
    ],
  },
  {
    id: 'otomasi',
    icon: Workflow,
    title: 'Otomasi Pekerjaan Rutin',
    plain: 'Biarkan komputer mengerjakan yang membosankan, tim Anda fokus pada yang penting.',
    examples: ['Laporan otomatis ke email', 'Sinkron data antar aplikasi', 'Impor data dari Excel / web', 'Integrasi API pihak ketiga'],
  },
  {
    id: 'server',
    icon: ServerCog,
    title: 'Server, Cloud & DevOps',
    plain: 'Aplikasi Anda tetap hidup, aman, dan bisa diperbarui tanpa drama.',
    examples: ['Setup VPS / cloud', 'Docker & deploy otomatis (CI/CD)', 'Monitoring & alarm gangguan', 'Domain, SSL & migrasi server'],
  },
  {
    id: 'data',
    icon: Database,
    title: 'Data & Dashboard',
    plain: 'Ubah tumpukan data yang tercecer menjadi angka yang bisa dipakai untuk mengambil keputusan.',
    examples: ['Pindah Excel ke database', 'Backup terjadwal & pemulihan', 'Dashboard penjualan / operasional', 'Pengaturan hak akses data'],
  },
  {
    id: 'jaringan',
    icon: Network,
    title: 'Aplikasi Pemantau Jaringan',
    plain: 'Lihat kondisi jaringan kantor dari satu layar — tahu ada masalah sebelum karyawan mengeluh.',
    examples: [
      'Dashboard status perangkat & koneksi',
      'Notifikasi saat internet / perangkat mati',
      'Laporan pemakaian bandwidth',
      'Manajemen user & voucher hotspot',
    ],
  },
  {
    id: 'cek-kesehatan',
    icon: Stethoscope,
    title: 'Cek Kesehatan IT',
    plain: 'Seperti medical check-up, tapi untuk sistem usaha Anda. Ketahui risikonya sebelum jadi masalah.',
    examples: ['Audit keamanan dasar', 'Review aplikasi buatan vendor', 'Peta jalan digitalisasi bertahap', 'Pendampingan memilih software'],
  },
]

// Pemilih masalah: orang awam cukup klik masalah yang paling mirip.
export const PROBLEMS = [
  {
    id: 'excel',
    text: 'Data masih di Excel, tersebar di banyak laptop, dan takut hilang.',
    service: 'data',
    answer:
      'Data Anda kita kumpulkan ke satu database yang rapi, dengan backup otomatis setiap malam. Kalau laptop rusak, data tetap aman.',
    firstStep: 'Kirim contoh file Excel yang paling sering dipakai — kita petakan bersama.',
  },
  {
    id: 'ketik-ulang',
    text: 'Pekerjaan yang sama diketik ulang setiap hari: rekap, laporan, copy-paste.',
    service: 'otomasi',
    answer:
      'Pekerjaan berulang bisa dijalankan otomatis oleh program kecil. Laporan jadi sendiri dan langsung terkirim ke email Anda.',
    firstStep: 'Catat satu pekerjaan rutin yang paling memakan waktu, lalu ceritakan langkah-langkahnya.',
  },
  {
    id: 'web-mati',
    text: 'Website atau aplikasi tiba-tiba mati, dan tidak ada yang tahu kenapa.',
    service: 'server',
    answer:
      'Kita pasang pemantau yang memberi tahu begitu ada gangguan — sering kali sebelum pelanggan Anda sadar — lalu rapikan servernya agar lebih tahan banting.',
    firstStep: 'Siapkan informasi hosting / server yang Anda pakai sekarang.',
  },
  {
    id: 'wifi',
    text: 'Internet kantor sering putus, tapi tidak ada yang tahu perangkat mana yang bermasalah.',
    service: 'jaringan',
    answer:
      'Kita buatkan aplikasi pemantau yang menampilkan kondisi setiap perangkat jaringan di satu layar dan mengirim notifikasi saat ada yang mati. Anda tahu masalahnya di mana, bukan sekadar menebak.',
    firstStep: 'Catat perangkat jaringan yang Anda punya (merek router, jumlah access point) dan kapan biasanya gangguan terjadi.',
  },
  {
    id: 'vendor',
    text: 'Sudah bayar vendor, tapi aplikasinya sulit diubah dan kodenya tidak diberikan.',
    service: 'cek-kesehatan',
    answer:
      'Kita periksa kondisi aplikasi Anda, jelaskan risikonya dengan bahasa sederhana, lalu beri pilihan: dilanjutkan, diperbaiki, atau dibangun ulang.',
    firstStep: 'Kumpulkan akses yang Anda punya (hosting, domain, akun admin aplikasi).',
  },
  {
    id: 'mulai',
    text: 'Ingin "go digital" tapi bingung mulai dari mana tanpa boros biaya.',
    service: 'aplikasi',
    answer:
      'Mulai dari yang paling berdampak dulu, kecil tapi langsung terasa. Bentuknya bisa website, aplikasi HP, atau aplikasi komputer — kita pilih yang paling pas, lalu dibangun bertahap sesuai anggaran.',
    firstStep: 'Ceritakan alur kerja usaha Anda dari pesanan masuk sampai barang/jasa diterima pelanggan.',
  },
]

// Prinsip kerja — huruf depannya membentuk kata B.L.E.S.S.
export const PRINCIPLES = [
  {
    letter: 'B',
    icon: MessagesSquare,
    title: 'Bahasa yang Mudah',
    desc: 'Tanpa istilah yang membingungkan. Setiap usulan dijelaskan seperti ngobrol dengan teman, supaya Anda bisa memutuskan dengan yakin.',
  },
  {
    letter: 'L',
    icon: UserCheck,
    title: 'Langsung ke Ahlinya',
    desc: 'Tidak ada pesan yang hilang di tengah jalan. Anda bicara langsung dengan orang yang merancang, membangun, dan merawat sistem Anda.',
  },
  {
    letter: 'E',
    icon: Target,
    title: 'Efisien & Tepat Guna',
    desc: 'Solusi yang pas, bukan yang paling rumit atau paling mahal. Kalau cukup dengan spreadsheet yang dirapikan, kami akan bilang begitu.',
  },
  {
    letter: 'S',
    icon: KeyRound,
    title: 'Serah Terima Penuh',
    highlight: '100% kode & akses jadi milik Anda',
    desc: 'Kode sumber, akses server, dan dokumentasi diserahkan ke Anda. Anda tidak "tersandera" oleh vendor — termasuk oleh kami.',
  },
  {
    letter: 'S',
    icon: HeartHandshake,
    title: 'Setia Mendampingi',
    desc: 'Selesai dibuat bukan berarti selesai urusan. Ada masa garansi dan pilihan perawatan rutin agar sistem tetap sehat.',
  },
]

export const VISION =
  'Menjadi mitra teknologi yang membuat setiap usaha — sekecil apa pun — merasakan manfaat sistem yang baik: tenang, rapi, dan terus bertumbuh.'

export const MISSIONS = [
  'Menerjemahkan teknologi ke bahasa sehari-hari, agar setiap klien bisa mengambil keputusan dengan yakin.',
  'Membangun solusi yang tepat guna dan sesuai anggaran — bukan yang paling mahal atau paling rumit.',
  'Menyerahkan kepemilikan penuh kepada klien: kode sumber, akses, dan dokumentasi.',
  'Menjaga sistem tetap sehat setelah selesai dibuat melalui pendampingan dan perawatan berkelanjutan.',
  'Berbagi pengetahuan secara terbuka lewat open source dan edukasi, agar ekosistem digital lokal ikut tumbuh.',
]

export const PROCESS = [
  { icon: MessageCircle, title: 'Ngobrol Dulu', desc: 'Ceritakan masalah Anda dengan bahasa sendiri. Konsultasi awal gratis.' },
  { icon: FileText, title: 'Diagnosa & Usulan', desc: 'Anda menerima usulan tertulis: masalahnya apa, solusinya apa, berapa lama, berapa biaya.' },
  { icon: Hammer, title: 'Bangun Bertahap', desc: 'Dikerjakan per bagian dengan demo berkala. Anda melihat progres, bukan hanya menunggu.' },
  { icon: PackageCheck, title: 'Serah Terima', desc: 'Sistem, kode sumber, akses, dan panduan pemakaian diserahkan lengkap.' },
  { icon: LifeBuoy, title: 'Dampingi & Rawat', desc: 'Masa garansi perbaikan, plus pilihan perawatan bulanan bila dibutuhkan.' },
]

// ============================================================
// Paket & promosi (section #paket)
// Prinsip: tidak ada harga coret, countdown, atau testimoni rekaan.
// Harga `price` = batas bawah ("mulai dari"); harga akhir tetap lewat usulan tertulis.
// Kosongkan bila belum mau ditampilkan: tampil "Estimasi tertulis sebelum mulai".
// ============================================================
export const OFFERS = {
  eyebrow: 'Paket & Promo',
  title: 'Lihat dulu hasilnya, baru putuskan',
  lead: 'Teknologi AI membuat pekerjaan dasar jauh lebih cepat. Penghematannya kami kembalikan ke Anda dalam bentuk risiko yang lebih kecil: coba dulu, harga jelas, bayar bertahap.',
  // Alasan di balik harga — orang percaya harga yang ada alasannya
  honesty:
    'Kami memakai AI untuk mempercepat pekerjaan, lalu setiap hasilnya diperiksa dan diarahkan langsung oleh praktisi berpengalaman. Cepat, tapi tetap ada manusia yang bertanggung jawab.',
}

// Langkah pertama tanpa biaya — mengurangi rasa takut "salah beli"
export const FREE_STARTERS = [
  {
    id: 'prototipe',
    need: 'Prototipe gratis (1–2 minggu)',
    title: 'Prototipe Gratis',
    badge: 'Paling populer untuk dicoba',
    desc: 'Ceritakan satu masalah. Dalam 1–2 minggu Anda menerima contoh tampilan yang bisa diklik, supaya bisa menilai sendiri sebelum bayar apa pun.',
    points: ['Satu alur kerja utama', 'Tanpa kewajiban melanjutkan', 'Boleh dibawa ke tim lain'],
    cta: 'Minta prototipe',
  },
  {
    id: 'cek-ringan',
    need: 'Cek kesehatan IT',
    title: 'Cek Kesehatan IT Ringan',
    desc: 'Sesi ngobrol santai tentang sistem yang Anda pakai sekarang, ditutup ringkasan tertulis: apa yang aman, apa yang berisiko, apa yang bisa ditunda.',
    points: ['Ringkasan tertulis sederhana', 'Tanpa istilah teknis', 'Cocok untuk aplikasi buatan vendor'],
    cta: 'Jadwalkan cek',
  },
]

export const PACKAGES = [
  {
    id: 'mulai',
    need: 'Aplikasi (web / HP / desktop)',
    name: 'Mulai',
    for: 'Satu masalah yang jelas',
    price: 'Rp 8 juta',
    duration: '± 4–6 minggu',
    points: ['Satu aplikasi / satu otomasi', 'Responsive web (PWA)', 'Demo di setiap tahap', 'Serah terima kode & akses'],
  },
  {
    id: 'bisnis',
    need: 'Aplikasi (web / HP / desktop)',
    name: 'Bisnis',
    for: 'Usaha yang ingin rapi menyeluruh',
    price: 'Rp 30 juta',
    duration: '± 2–4 bulan',
    featured: true,
    points: ['Beberapa modul saling terhubung', 'Web + mobile / desktop', 'Server, backup & monitoring', 'Pelatihan tim', 'Garansi + perawatan awal'],
  },
  {
    id: 'khusus',
    need: 'Belum tahu, mau konsultasi',
    name: 'Khusus',
    for: 'Kebutuhan besar atau tidak biasa',
    price: '',
    duration: 'Sesuai usulan tertulis',
    points: ['Dirancang dari nol bersama Anda', 'Dipecah per tahap sesuai anggaran', 'Integrasi sistem yang sudah ada'],
  },
]

// Pembalik risiko — setiap janji harus benar-benar ditepati
export const GUARANTEES = [
  { icon: 'wallet', title: 'Bayar per tahap', desc: 'Dibayar setelah Anda melihat demo, bukan lunas di depan.' },
  { icon: 'key', title: 'Kode milik Anda', desc: '100% kode & akses diserahkan. Tidak ada jebakan vendor.' },
  { icon: 'shield', title: 'Garansi perbaikan', desc: 'Ada masa garansi setelah serah terima, tertulis di usulan.' },
]

// Jam kerja yang jujur — durasi paket di atas sudah memperhitungkan ini.
export const WORK_SCHEDULE = {
  title: 'Catatan waktu pengerjaan',
  desc: 'Proyek dikerjakan 2 hari dalam seminggu, yaitu hari Sabtu dan Minggu. Estimasi durasi di atas sudah memperhitungkan jadwal ini, sehingga Anda tahu sejak awal kapan hasil bisa dilihat.',
  days: ['Sabtu', 'Minggu'],
}

export const FAQ = [
  {
    q: 'Saya sama sekali tidak paham teknologi. Apakah bisa?',
    a: 'Justru untuk Anda kami ada. Anda cukup menceritakan masalahnya dengan bahasa sehari-hari, urusan teknis biar kami yang terjemahkan. Setiap keputusan akan dijelaskan dulu sampai Anda paham.',
  },
  {
    q: 'Apakah hanya bisa membuat website?',
    a: 'Tidak. Kami membuat aplikasi cross-platform: responsive web (PWA), mobile (Android & iOS), dan desktop untuk komputer kantor. Kami bantu pilihkan bentuk yang paling pas dengan kebutuhan dan anggaran — sering kali satu sistem bisa dipakai dari komputer dan HP sekaligus.',
  },
  {
    q: 'Berapa biayanya?',
    a: 'Tergantung besar-kecilnya kebutuhan, tapi tidak ada biaya kejutan. Konsultasi dan prototipe awal gratis, lalu Anda menerima usulan tertulis berisi lingkup, durasi, dan rincian biaya sebelum bayar apa pun. Pembayaran dibagi per tahap setelah demo. Lihat bagian Paket untuk gambarannya.',
  },
  {
    q: 'Katanya dibuat dengan AI. Apakah kualitasnya terjamin?',
    a: 'AI kami pakai untuk mempercepat pekerjaan rutin, bukan untuk menggantikan tanggung jawab. Setiap hasil diperiksa dan diarahkan praktisi berpengalaman, diuji, lalu didokumentasikan. Karena kodenya diserahkan ke Anda, kualitasnya bisa diperiksa siapa pun kapan pun.',
  },
  {
    q: 'Usaha saya masih kecil. Apakah layak?',
    a: 'Sangat layak. Banyak perbaikan kecil — seperti backup otomatis atau laporan otomatis — yang biayanya ringan tapi dampaknya terasa setiap hari.',
  },
  {
    q: 'Apakah kode program dan aksesnya jadi milik saya?',
    a: 'Ya, 100%. Kode sumber, akses server, domain, dan dokumentasi diserahkan ke Anda. Kalau suatu hari Anda ingin pindah ke tim lain, semuanya sudah siap.',
  },
  {
    q: 'Bagaimana kalau ada masalah setelah selesai?',
    a: 'Setiap proyek punya masa garansi perbaikan. Setelah itu tersedia pilihan perawatan bulanan mulai dari Rp 500 ribu (backup, pemantauan, dan perbaikan kecil), atau bantuan per kejadian bila diperlukan.',
  },
  {
    q: 'Bisa melanjutkan aplikasi buatan vendor lain?',
    a: 'Bisa. Kami mulai dengan "Cek Kesehatan IT" untuk melihat kondisinya, lalu memberi pilihan yang jujur: dilanjutkan, diperbaiki, atau dibangun ulang.',
  },
  {
    q: 'Kapan proyek saya dikerjakan?',
    a: 'Pengerjaan dilakukan 2 hari dalam seminggu, yaitu Sabtu dan Minggu. Karena itu setiap usulan tertulis mencantumkan estimasi durasi yang sudah memperhitungkan jadwal ini, dan Anda melihat perkembangannya lewat demo di tiap tahap.',
  },
  {
    q: 'Kerjanya online atau datang ke lokasi?',
    a: 'Hampir semua pekerjaan dapat dikerjakan jarak jauh, jadi lokasi usaha Anda tidak menjadi kendala. Bila diperlukan, pertemuan langsung dapat diatur sesuai kesepakatan.',
  },
]

// Kantor pixel + asisten AI (section #kantor). Hanya tampil bila API & AI aktif.
export const OFFICE = {
  eyebrow: 'Kantor Virtual',
  title: 'Mampir ke kantor kami',
  lead: 'Kenalan dengan Sasa, asisten virtual Dev Sys Bless. Tanyakan apa saja seputar layanan kami, jawabannya langsung muncul.',
  canvasLabel:
    'Ilustrasi kantor pixel Dev Sys Bless: tiga karyawan virtual (Rara, Dimas, Sasa) di meja masing-masing, dan Anda di lobi.',
  you: 'Anda',
  agentStatus: { idle: 'sedang santai', working: 'sedang bekerja', failed: 'mengalami kendala' },
  hint: 'Klik karakter untuk berkenalan.',
  status: { online: 'Asisten virtual · online', typing: 'Asisten virtual · sedang mengetik…' },
  inputLabel: 'Pertanyaan untuk Sasa',
  send: 'Kirim',
  agents: [
    { id: 'resepsionis', name: 'Rara', role: 'Resepsionis', intro: 'Halo! Pesan dari formulir kontak saya yang terima.' },
    { id: 'analis', name: 'Dimas', role: 'Analis', intro: 'Saya merapikan angka-angka supaya mudah dibaca.' },
    { id: 'asisten', name: 'Sasa', role: 'Asisten', intro: 'Ada yang ingin ditanyakan? Ketik di kolom chat ya!' },
  ],
  greeting:
    'Halo, saya Sasa 👋 Saya bisa menjelaskan layanan Dev Sys Bless, cara kerja, sampai bentuk aplikasi yang cocok untuk usaha Anda. Mau tanya apa?',
  suggestions: ['Layanannya apa saja?', 'Bisa buat aplikasi HP?', 'Berapa biayanya?', 'Usaha saya kecil, cocok?'],
  placeholder: 'Tulis pertanyaan Anda…',
  typing: 'Sedang mengetik…',
  privacyNote:
    'Jangan menulis data pribadi. Nomor HP, email, dan alamat otomatis disamarkan sebelum dikirim ke AI, dan isi chat tidak disimpan.',
  redactedNote: 'Data pribadi disamarkan',
  disclaimer: 'Jawaban dibuat AI dan bisa keliru. Untuk kepastian, hubungi kami lewat formulir kontak.',
  contactCta: 'Konsultasi lewat formulir',
}

// Pilihan "Yang Anda butuhkan". `value` dikirim ke backend dan HARUS sama di kedua bahasa
// (dipakai sebagai kategori di devsysbless-api); hanya `label` yang diterjemahkan.
export const CONTACT_NEEDS = [
  { value: 'Aplikasi (web / HP / desktop)', label: 'Aplikasi (web / HP / desktop)' },
  { value: 'Otomasi pekerjaan', label: 'Otomasi pekerjaan' },
  { value: 'Server / cloud', label: 'Server / cloud' },
  { value: 'Data & dashboard', label: 'Data & dashboard' },
  { value: 'Aplikasi pemantau jaringan', label: 'Aplikasi pemantau jaringan' },
  { value: 'Cek kesehatan IT', label: 'Cek kesehatan IT' },
  { value: 'Belum tahu, mau konsultasi', label: 'Belum tahu, mau konsultasi' },
  { value: 'Prototipe gratis (1–2 minggu)', label: 'Prototipe gratis (1–2 minggu)' },
]
