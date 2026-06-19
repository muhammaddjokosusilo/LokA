const docx = require("docx");
const fs = require("fs");
const path = require("path");

const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  ImageRun,
  PageBreak,
  Tab,
  TabStopType,
  TabStopPosition,
  ShadingType,
  convertInchesToTwip,
  TableOfContents,
  Header,
  Footer,
  PageNumber,
  NumberFormat,
  LevelFormat,
  UnderlineType,
  ExternalHyperlink,
  SectionType,
  LineRuleType,
} = docx;

// Image paths
const imgDir = "C:\\Users\\USER\\.gemini\\antigravity\\brain\\a0c222f9-ae04-4b26-be53-a6d8940ff1d7";

function loadImage(filename) {
  const files = fs.readdirSync(imgDir);
  const match = files.find(f => f.startsWith(filename) && f.endsWith(".png"));
  if (match) {
    return fs.readFileSync(path.join(imgDir, match));
  }
  return null;
}

// Helper functions
function heading1(text) {
  return new Paragraph({
    children: [new TextRun({ text, bold: true, size: 32, font: "Times New Roman" })],
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 240, after: 120 },
    alignment: AlignmentType.LEFT,
  });
}

function heading2(text) {
  return new Paragraph({
    children: [new TextRun({ text, bold: true, size: 28, font: "Times New Roman" })],
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 200, after: 100 },
    alignment: AlignmentType.LEFT,
  });
}

function heading3(text) {
  return new Paragraph({
    children: [new TextRun({ text, bold: true, size: 24, font: "Times New Roman" })],
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 160, after: 80 },
    alignment: AlignmentType.LEFT,
  });
}

function para(text, options = {}) {
  return new Paragraph({
    children: [new TextRun({ text, size: 24, font: "Times New Roman", ...options })],
    spacing: { after: 120, line: 360 },
    alignment: AlignmentType.JUSTIFIED,
  });
}

function boldPara(label, value) {
  return new Paragraph({
    children: [
      new TextRun({ text: label, bold: true, size: 24, font: "Times New Roman" }),
      new TextRun({ text: value, size: 24, font: "Times New Roman" }),
    ],
    spacing: { after: 80, line: 360 },
    alignment: AlignmentType.JUSTIFIED,
  });
}

function bullet(text, level = 0) {
  return new Paragraph({
    children: [new TextRun({ text, size: 24, font: "Times New Roman" })],
    bullet: { level },
    spacing: { after: 60, line: 360 },
  });
}

function numberedItem(text) {
  return new Paragraph({
    children: [new TextRun({ text, size: 24, font: "Times New Roman" })],
    numbering: { reference: "main-numbering", level: 0 },
    spacing: { after: 60, line: 360 },
  });
}

function emptyLine() {
  return new Paragraph({ children: [], spacing: { after: 120 } });
}

function pageBreakPara() {
  return new Paragraph({ children: [new PageBreak()] });
}

function imageBlock(imgData, width, height, caption) {
  const elements = [];
  if (imgData) {
    elements.push(
      new Paragraph({
        children: [
          new ImageRun({
            data: imgData,
            transformation: { width, height },
            type: "png",
          }),
        ],
        alignment: AlignmentType.CENTER,
        spacing: { before: 120, after: 60 },
      })
    );
  }
  elements.push(
    new Paragraph({
      children: [new TextRun({ text: caption, italics: true, size: 20, font: "Times New Roman" })],
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
    })
  );
  return elements;
}

function createTableCell(text, options = {}) {
  return new TableCell({
    children: [
      new Paragraph({
        children: [new TextRun({ text, size: 22, font: "Times New Roman", bold: options.bold || false })],
        alignment: options.alignment || AlignmentType.LEFT,
        spacing: { after: 40 },
      }),
    ],
    width: options.width ? { size: options.width, type: WidthType.PERCENTAGE } : undefined,
    shading: options.shading ? { type: ShadingType.SOLID, color: options.shading } : undefined,
    verticalAlign: "center",
    margins: { top: 40, bottom: 40, left: 80, right: 80 },
  });
}

// Load images
const landingImg = loadImage("landing_page");
const loginImg = loadImage("login_page");
const registerImg = loadImage("register_page");
const checkoutImg = loadImage("checkout_page");
const userDashImg = loadImage("user_dashboard");
const adminDashImg = loadImage("admin_dashboard");
const materialsImg = loadImage("materials_page");

// Build document
const doc = new Document({
  numbering: {
    config: [
      {
        reference: "main-numbering",
        levels: [
          {
            level: 0,
            format: LevelFormat.DECIMAL,
            text: "%1.",
            alignment: AlignmentType.LEFT,
          },
        ],
      },
    ],
  },
  styles: {
    default: {
      document: {
        run: { font: "Times New Roman", size: 24 },
      },
    },
  },
  sections: [
    // ==================== COVER PAGE ====================
    {
      properties: {
        page: {
          margin: { top: convertInchesToTwip(1), bottom: convertInchesToTwip(1), left: convertInchesToTwip(1.5), right: convertInchesToTwip(1) },
        },
      },
      children: [
        emptyLine(), emptyLine(), emptyLine(), emptyLine(),
        new Paragraph({
          children: [new TextRun({ text: "LAPORAN FINAL PROJECT", bold: true, size: 36, font: "Times New Roman" })],
          alignment: AlignmentType.CENTER,
          spacing: { after: 200 },
        }),
        new Paragraph({
          children: [new TextRun({ text: "SOFTWARE DEVELOPMENT DOCUMENTATION", bold: true, size: 32, font: "Times New Roman" })],
          alignment: AlignmentType.CENTER,
          spacing: { after: 400 },
        }),
        emptyLine(),
        new Paragraph({
          children: [new TextRun({ text: "APLIKASI LokA", bold: true, size: 40, font: "Times New Roman", color: "8B4513" })],
          alignment: AlignmentType.CENTER,
          spacing: { after: 80 },
        }),
        new Paragraph({
          children: [new TextRun({ text: "Platform E-Learning LPK LokA Indonesia", size: 28, font: "Times New Roman", italics: true })],
          alignment: AlignmentType.CENTER,
          spacing: { after: 120 },
        }),
        new Paragraph({
          children: [new TextRun({ text: "(Website & Mobile Application)", size: 24, font: "Times New Roman" })],
          alignment: AlignmentType.CENTER,
          spacing: { after: 600 },
        }),
        emptyLine(), emptyLine(), emptyLine(),
        emptyLine(), emptyLine(), emptyLine(),
        emptyLine(), emptyLine(), emptyLine(),
        emptyLine(), emptyLine(),
        new Paragraph({
          children: [new TextRun({ text: "Disusun Oleh:", size: 24, font: "Times New Roman" })],
          alignment: AlignmentType.CENTER,
          spacing: { after: 120 },
        }),
        new Paragraph({
          children: [new TextRun({ text: "Muhammad Djoko Susilo", bold: true, size: 28, font: "Times New Roman" })],
          alignment: AlignmentType.CENTER,
          spacing: { after: 600 },
        }),
        emptyLine(), emptyLine(),
        new Paragraph({
          children: [new TextRun({ text: "Juni 2026", size: 24, font: "Times New Roman" })],
          alignment: AlignmentType.CENTER,
        }),
      ],
    },

    // ==================== DAFTAR ISI ====================
    {
      properties: {
        page: {
          margin: { top: convertInchesToTwip(1), bottom: convertInchesToTwip(1), left: convertInchesToTwip(1.5), right: convertInchesToTwip(1) },
        },
      },
      children: [
        new Paragraph({
          children: [new TextRun({ text: "DAFTAR ISI", bold: true, size: 32, font: "Times New Roman" })],
          alignment: AlignmentType.CENTER,
          spacing: { after: 400 },
        }),
        emptyLine(),
        para("HALAMAN JUDUL .............................................................. i"),
        para("DAFTAR ISI ...................................................................... ii"),
        para("BAB I PENDAHULUAN ........................................................ 1"),
        para("    1.1 Latar Belakang ....................................................... 1"),
        para("    1.2 Tujuan Proyek ......................................................... 1"),
        para("    1.3 Ruang Lingkup ....................................................... 2"),
        para("BAB II ANALISIS DAN PERANCANGAN .............................. 3"),
        para("    2.1 Deskripsi Aplikasi .................................................... 3"),
        para("    2.2 Technology Stack ..................................................... 3"),
        para("    2.3 Arsitektur Sistem ..................................................... 4"),
        para("    2.4 Perancangan Database ............................................... 5"),
        para("    2.5 Struktur Direktori Proyek ........................................... 7"),
        para("BAB III IMPLEMENTASI ..................................................... 8"),
        para("    3.1 Fitur Sisi Publik (Website & Mobile) ............................ 8"),
        para("    3.2 Fitur Sisi User (Dashboard Siswa) ............................... 10"),
        para("    3.3 Fitur Sisi Admin (Admin Panel) .................................. 13"),
        para("    3.4 Keamanan dan Otorisasi ............................................. 15"),
        para("BAB IV SCREENSHOT APLIKASI ......................................... 16"),
        para("BAB V PENGUJIAN ......................................................... 20"),
        para("    5.1 Pengujian Fungsional ................................................ 20"),
        para("    5.2 Pengujian Responsivitas ............................................. 21"),
        para("BAB VI KESIMPULAN DAN SARAN ..................................... 22"),
        para("    6.1 Kesimpulan ............................................................. 22"),
        para("    6.2 Saran ..................................................................... 22"),
      ],
    },

    // ==================== BAB I: PENDAHULUAN ====================
    {
      properties: {
        page: {
          margin: { top: convertInchesToTwip(1), bottom: convertInchesToTwip(1), left: convertInchesToTwip(1.5), right: convertInchesToTwip(1) },
        },
      },
      children: [
        heading1("BAB I"),
        heading1("PENDAHULUAN"),
        emptyLine(),

        heading2("1.1 Latar Belakang"),
        para("Dalam era globalisasi dan digitalisasi yang semakin pesat, kebutuhan akan platform pendidikan dan pelatihan berbasis teknologi menjadi sangat penting. LPK (Lembaga Pelatihan Kerja) LokA Indonesia merupakan lembaga yang bergerak dalam bidang persiapan karir internasional, menyediakan program pelatihan untuk mempersiapkan tenaga kerja Indonesia yang siap bersaing di pasar global."),
        para("Sebelumnya, proses pendaftaran, pembayaran, pengumpulan dokumen persyaratan, dan pembelajaran masih dilakukan secara manual dan terpisah-pisah. Hal ini menimbulkan berbagai kendala seperti ketidakefisienan administrasi, kesulitan dalam memantau progres siswa, serta kurangnya aksesibilitas materi pembelajaran."),
        para("Untuk mengatasi permasalahan tersebut, dikembangkan aplikasi LokA sebagai platform e-learning terintegrasi yang mencakup seluruh alur bisnis mulai dari pendaftaran, pembayaran, verifikasi dokumen, pembelajaran materi, hingga evaluasi melalui test online. Aplikasi ini dibangun sebagai solusi cross-platform yang dapat diakses melalui website maupun perangkat mobile (Android & iOS)."),
        emptyLine(),

        heading2("1.2 Tujuan Proyek"),
        para("Tujuan dari pengembangan aplikasi LokA adalah sebagai berikut:"),
        bullet("Membangun platform e-learning terintegrasi yang dapat diakses melalui website dan aplikasi mobile."),
        bullet("Mengotomasi alur pendaftaran, pembayaran, dan verifikasi dokumen persyaratan peserta."),
        bullet("Menyediakan sistem pembelajaran online yang terstruktur dengan materi berbasis video."),
        bullet("Mengimplementasikan sistem evaluasi (test online) dengan penilaian otomatis."),
        bullet("Menyediakan panel admin untuk manajemen pengguna, materi, pembayaran, dan dokumen."),
        bullet("Mengimplementasikan sistem keamanan berbasis role (user dan admin) dengan Row Level Security."),
        emptyLine(),

        heading2("1.3 Ruang Lingkup"),
        para("Ruang lingkup pengembangan aplikasi LokA mencakup:"),
        bullet("Pengembangan aplikasi frontend menggunakan framework Expo (React Native) yang mendukung platform web, Android, dan iOS secara bersamaan."),
        bullet("Implementasi backend menggunakan Supabase yang menyediakan layanan Authentication, Database (PostgreSQL), dan Storage."),
        bullet("Fitur publik: Landing page, registrasi akun, login, dan halaman checkout pembayaran."),
        bullet("Fitur siswa: Dashboard progres, akses materi pembelajaran, test online, upload dokumen persyaratan, dan manajemen profil."),
        bullet("Fitur admin: Dashboard statistik, manajemen pengguna, manajemen materi dan soal, verifikasi pembayaran, dan verifikasi dokumen."),
        bullet("Desain responsif yang menyesuaikan tampilan antara desktop (sidebar) dan mobile (bottom navigation)."),
      ],
    },

    // ==================== BAB II: ANALISIS DAN PERANCANGAN ====================
    {
      properties: {
        page: {
          margin: { top: convertInchesToTwip(1), bottom: convertInchesToTwip(1), left: convertInchesToTwip(1.5), right: convertInchesToTwip(1) },
        },
      },
      children: [
        heading1("BAB II"),
        heading1("ANALISIS DAN PERANCANGAN"),
        emptyLine(),

        heading2("2.1 Deskripsi Aplikasi"),
        para("LokA adalah platform e-learning berbasis web dan mobile yang dikembangkan untuk LPK LokA Indonesia. Aplikasi ini berfungsi sebagai sistem manajemen pembelajaran (Learning Management System / LMS) yang terintegrasi dengan sistem administrasi pendaftaran dan pembayaran."),
        para("Aplikasi memiliki dua jenis pengguna utama:"),
        bullet("User (Siswa): Peserta pelatihan yang mendaftar, melakukan pembayaran, mengumpulkan dokumen, mengakses materi belajar, dan mengerjakan test online."),
        bullet("Admin: Pengelola yang memverifikasi pembayaran, menyetujui dokumen, mengelola materi dan soal, serta memantau statistik keseluruhan."),
        para("Alur utama aplikasi adalah: Registrasi → Pembayaran → Verifikasi Admin → Akun Aktif → Akses Materi → Test Online → Sertifikasi."),
        emptyLine(),

        heading2("2.2 Technology Stack"),
        para("Berikut adalah teknologi yang digunakan dalam pengembangan aplikasi LokA:"),
        emptyLine(),

        // Tech stack table
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({
              children: [
                createTableCell("Kategori", { bold: true, shading: "D4A574", width: 25 }),
                createTableCell("Teknologi", { bold: true, shading: "D4A574", width: 30 }),
                createTableCell("Keterangan", { bold: true, shading: "D4A574", width: 45 }),
              ],
            }),
            new TableRow({
              children: [
                createTableCell("Framework", { width: 25 }),
                createTableCell("Expo SDK 54 (React Native)", { width: 30 }),
                createTableCell("Framework cross-platform untuk web, Android, dan iOS", { width: 45 }),
              ],
            }),
            new TableRow({
              children: [
                createTableCell("Routing", { width: 25 }),
                createTableCell("Expo Router v6", { width: 30 }),
                createTableCell("File-based routing system", { width: 45 }),
              ],
            }),
            new TableRow({
              children: [
                createTableCell("Bahasa Pemrograman", { width: 25 }),
                createTableCell("TypeScript", { width: 30 }),
                createTableCell("Superset JavaScript dengan type safety", { width: 45 }),
              ],
            }),
            new TableRow({
              children: [
                createTableCell("UI Library", { width: 25 }),
                createTableCell("React Native 0.81", { width: 30 }),
                createTableCell("Library UI cross-platform", { width: 45 }),
              ],
            }),
            new TableRow({
              children: [
                createTableCell("Backend (BaaS)", { width: 25 }),
                createTableCell("Supabase", { width: 30 }),
                createTableCell("Backend-as-a-Service (Auth + PostgreSQL + Storage)", { width: 45 }),
              ],
            }),
            new TableRow({
              children: [
                createTableCell("Database", { width: 25 }),
                createTableCell("PostgreSQL (via Supabase)", { width: 30 }),
                createTableCell("Relational database dengan Row Level Security", { width: 45 }),
              ],
            }),
            new TableRow({
              children: [
                createTableCell("Storage", { width: 25 }),
                createTableCell("Supabase Storage", { width: 30 }),
                createTableCell("Penyimpanan file (bukti bayar, dokumen)", { width: 45 }),
              ],
            }),
            new TableRow({
              children: [
                createTableCell("Animasi", { width: 25 }),
                createTableCell("React Native Reanimated", { width: 30 }),
                createTableCell("Library animasi performan", { width: 45 }),
              ],
            }),
            new TableRow({
              children: [
                createTableCell("State Management", { width: 25 }),
                createTableCell("React Hooks (useState, useEffect)", { width: 30 }),
                createTableCell("Manajemen state menggunakan built-in React hooks", { width: 45 }),
              ],
            }),
          ],
        }),
        emptyLine(),

        heading2("2.3 Arsitektur Sistem"),
        para("Aplikasi LokA menggunakan arsitektur client-server dengan pendekatan Backend-as-a-Service (BaaS). Berikut penjelasan arsitektur sistem:"),
        emptyLine(),

        heading3("2.3.1 Arsitektur Umum"),
        para("Arsitektur aplikasi LokA terdiri dari tiga lapisan utama:"),
        bullet("Presentation Layer (Frontend): Dibangun menggunakan Expo React Native yang di-render pada tiga platform — Web Browser, Android, dan iOS. Menggunakan Expo Router untuk file-based routing."),
        bullet("Backend Layer (Supabase): Menyediakan layanan Authentication (email/password), Database (PostgreSQL dengan RLS), dan Storage (penyimpanan file)."),
        bullet("Data Layer (PostgreSQL): Database relasional yang menyimpan data pengguna, kursus, materi, pembayaran, dokumen, dan hasil test."),
        emptyLine(),

        heading3("2.3.2 Alur Autentikasi dan Otorisasi"),
        para("Sistem menggunakan autentikasi berbasis Supabase Auth dengan alur sebagai berikut:"),
        bullet("Pengguna melakukan registrasi dengan email, password, nama lengkap, dan pilihan kursus."),
        bullet("Trigger database secara otomatis membuat record di tabel profiles dengan status is_active = false."),
        bullet("Setelah login, sistem memeriksa role pengguna (user/admin) dan status aktivasi untuk menentukan routing."),
        bullet("Admin diarahkan ke /admin, user aktif ke /dashboard, user tidak aktif ke /checkout."),
        bullet("Row Level Security (RLS) diterapkan pada semua tabel untuk memastikan user hanya dapat mengakses data miliknya sendiri."),
        emptyLine(),

        heading3("2.3.3 Alur Bisnis Utama"),
        para("Alur bisnis utama aplikasi LokA:"),
        bullet("Pendaftaran: User mendaftar dan memilih program kursus yang tersedia."),
        bullet("Pembayaran: User memilih metode pembayaran (Bank Transfer/DANA/QRIS), mengunggah bukti bayar, dan menunggu verifikasi admin."),
        bullet("Aktivasi: Admin memverifikasi pembayaran dan mengaktifkan akun user dengan masa langganan 1 tahun."),
        bullet("Pembelajaran: User mengakses materi secara berurutan (sequential unlock). Setiap materi memiliki video YouTube embedded."),
        bullet("Evaluasi: User mengerjakan test online (multiple choice) setelah setiap materi. Passing grade adalah 90/100."),
        bullet("Dokumen: User mengunggah 10 jenis dokumen persyaratan (KTP, KK, Akta, Ijazah, dll.) untuk proses sertifikasi."),

        pageBreakPara(),

        heading2("2.4 Perancangan Database"),
        para("Database aplikasi LokA menggunakan PostgreSQL yang dikelola oleh Supabase. Berikut adalah skema tabel-tabel yang digunakan:"),
        emptyLine(),

        heading3("2.4.1 Tabel courses"),
        para("Menyimpan data program kursus yang tersedia."),
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({ children: [createTableCell("Kolom", { bold: true, shading: "D4A574" }), createTableCell("Tipe Data", { bold: true, shading: "D4A574" }), createTableCell("Keterangan", { bold: true, shading: "D4A574" })] }),
            new TableRow({ children: [createTableCell("id"), createTableCell("SERIAL (PK)"), createTableCell("Primary key auto-increment")] }),
            new TableRow({ children: [createTableCell("title"), createTableCell("TEXT"), createTableCell("Judul kursus")] }),
            new TableRow({ children: [createTableCell("description"), createTableCell("TEXT"), createTableCell("Deskripsi kursus")] }),
            new TableRow({ children: [createTableCell("price"), createTableCell("DECIMAL"), createTableCell("Harga kursus (Rupiah)")] }),
            new TableRow({ children: [createTableCell("created_at"), createTableCell("TIMESTAMPTZ"), createTableCell("Waktu pembuatan")] }),
          ],
        }),
        emptyLine(),

        heading3("2.4.2 Tabel profiles"),
        para("Menyimpan data profil pengguna, terhubung dengan tabel auth.users milik Supabase."),
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({ children: [createTableCell("Kolom", { bold: true, shading: "D4A574" }), createTableCell("Tipe Data", { bold: true, shading: "D4A574" }), createTableCell("Keterangan", { bold: true, shading: "D4A574" })] }),
            new TableRow({ children: [createTableCell("id"), createTableCell("UUID (PK, FK)"), createTableCell("Referensi ke auth.users")] }),
            new TableRow({ children: [createTableCell("full_name"), createTableCell("TEXT"), createTableCell("Nama lengkap")] }),
            new TableRow({ children: [createTableCell("email"), createTableCell("TEXT (UNIQUE)"), createTableCell("Alamat email")] }),
            new TableRow({ children: [createTableCell("role"), createTableCell("ENUM (user_role)"), createTableCell("Role: user / admin")] }),
            new TableRow({ children: [createTableCell("phone_number"), createTableCell("TEXT"), createTableCell("Nomor telepon")] }),
            new TableRow({ children: [createTableCell("is_active"), createTableCell("BOOLEAN"), createTableCell("Status aktivasi (default: false)")] }),
            new TableRow({ children: [createTableCell("course_id"), createTableCell("INTEGER (FK)"), createTableCell("Referensi ke courses")] }),
            new TableRow({ children: [createTableCell("subscription_end_date"), createTableCell("TIMESTAMPTZ"), createTableCell("Tanggal akhir langganan")] }),
            new TableRow({ children: [createTableCell("created_at"), createTableCell("TIMESTAMPTZ"), createTableCell("Waktu pembuatan")] }),
          ],
        }),
        emptyLine(),

        heading3("2.4.3 Tabel payments"),
        para("Menyimpan data transaksi pembayaran pengguna."),
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({ children: [createTableCell("Kolom", { bold: true, shading: "D4A574" }), createTableCell("Tipe Data", { bold: true, shading: "D4A574" }), createTableCell("Keterangan", { bold: true, shading: "D4A574" })] }),
            new TableRow({ children: [createTableCell("id"), createTableCell("UUID (PK)"), createTableCell("Primary key")] }),
            new TableRow({ children: [createTableCell("user_id"), createTableCell("UUID (FK)"), createTableCell("Referensi ke profiles")] }),
            new TableRow({ children: [createTableCell("course_id"), createTableCell("INTEGER (FK)"), createTableCell("Referensi ke courses")] }),
            new TableRow({ children: [createTableCell("amount"), createTableCell("DECIMAL"), createTableCell("Jumlah pembayaran")] }),
            new TableRow({ children: [createTableCell("payment_method"), createTableCell("TEXT"), createTableCell("Metode: bank/dana/qris")] }),
            new TableRow({ children: [createTableCell("proof_url"), createTableCell("TEXT"), createTableCell("URL bukti pembayaran")] }),
            new TableRow({ children: [createTableCell("status"), createTableCell("ENUM (payment_status)"), createTableCell("Status: pending/approved/rejected")] }),
            new TableRow({ children: [createTableCell("created_at"), createTableCell("TIMESTAMPTZ"), createTableCell("Waktu pembuatan")] }),
          ],
        }),
        emptyLine(),

        heading3("2.4.4 Tabel documents"),
        para("Menyimpan data dokumen persyaratan yang diunggah oleh pengguna."),
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({ children: [createTableCell("Kolom", { bold: true, shading: "D4A574" }), createTableCell("Tipe Data", { bold: true, shading: "D4A574" }), createTableCell("Keterangan", { bold: true, shading: "D4A574" })] }),
            new TableRow({ children: [createTableCell("id"), createTableCell("UUID (PK)"), createTableCell("Primary key")] }),
            new TableRow({ children: [createTableCell("user_id"), createTableCell("UUID (FK)"), createTableCell("Referensi ke profiles")] }),
            new TableRow({ children: [createTableCell("document_type"), createTableCell("TEXT"), createTableCell("Jenis: ktp/kk/akta/ijazah/dll.")] }),
            new TableRow({ children: [createTableCell("file_url"), createTableCell("TEXT"), createTableCell("URL file dokumen")] }),
            new TableRow({ children: [createTableCell("status"), createTableCell("ENUM (document_status)"), createTableCell("Status: pending/approved/rejected")] }),
            new TableRow({ children: [createTableCell("uploaded_at"), createTableCell("TIMESTAMPTZ"), createTableCell("Waktu upload")] }),
          ],
        }),
        emptyLine(),

        heading3("2.4.5 Tabel materials"),
        para("Menyimpan data materi pembelajaran."),
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({ children: [createTableCell("Kolom", { bold: true, shading: "D4A574" }), createTableCell("Tipe Data", { bold: true, shading: "D4A574" }), createTableCell("Keterangan", { bold: true, shading: "D4A574" })] }),
            new TableRow({ children: [createTableCell("id"), createTableCell("SERIAL (PK)"), createTableCell("Primary key auto-increment")] }),
            new TableRow({ children: [createTableCell("title"), createTableCell("TEXT"), createTableCell("Judul materi")] }),
            new TableRow({ children: [createTableCell("description"), createTableCell("TEXT"), createTableCell("Deskripsi materi")] }),
            new TableRow({ children: [createTableCell("video_url"), createTableCell("TEXT"), createTableCell("URL video YouTube")] }),
            new TableRow({ children: [createTableCell("duration_minutes"), createTableCell("INTEGER"), createTableCell("Durasi dalam menit")] }),
            new TableRow({ children: [createTableCell("order_index"), createTableCell("INTEGER"), createTableCell("Urutan tampil")] }),
            new TableRow({ children: [createTableCell("course_id"), createTableCell("INTEGER (FK)"), createTableCell("Referensi ke courses")] }),
            new TableRow({ children: [createTableCell("created_at"), createTableCell("TIMESTAMPTZ"), createTableCell("Waktu pembuatan")] }),
          ],
        }),
        emptyLine(),

        heading3("2.4.6 Tabel questions & options"),
        para("Menyimpan soal-soal test dan pilihan jawaban."),
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({ children: [createTableCell("Tabel", { bold: true, shading: "D4A574" }), createTableCell("Kolom", { bold: true, shading: "D4A574" }), createTableCell("Tipe Data", { bold: true, shading: "D4A574" }), createTableCell("Keterangan", { bold: true, shading: "D4A574" })] }),
            new TableRow({ children: [createTableCell("questions"), createTableCell("id"), createTableCell("SERIAL (PK)"), createTableCell("Primary key")] }),
            new TableRow({ children: [createTableCell("questions"), createTableCell("material_id"), createTableCell("INTEGER (FK)"), createTableCell("Referensi ke materials")] }),
            new TableRow({ children: [createTableCell("questions"), createTableCell("text"), createTableCell("TEXT"), createTableCell("Teks soal")] }),
            new TableRow({ children: [createTableCell("options"), createTableCell("id"), createTableCell("SERIAL (PK)"), createTableCell("Primary key")] }),
            new TableRow({ children: [createTableCell("options"), createTableCell("question_id"), createTableCell("INTEGER (FK)"), createTableCell("Referensi ke questions")] }),
            new TableRow({ children: [createTableCell("options"), createTableCell("text"), createTableCell("TEXT"), createTableCell("Teks pilihan jawaban")] }),
            new TableRow({ children: [createTableCell("options"), createTableCell("is_correct"), createTableCell("BOOLEAN"), createTableCell("Penanda jawaban benar")] }),
          ],
        }),
        emptyLine(),

        heading3("2.4.7 Tabel user_progress & user_test_results"),
        para("Menyimpan data progres belajar dan hasil test pengguna."),
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({ children: [createTableCell("Tabel", { bold: true, shading: "D4A574" }), createTableCell("Kolom Utama", { bold: true, shading: "D4A574" }), createTableCell("Keterangan", { bold: true, shading: "D4A574" })] }),
            new TableRow({ children: [createTableCell("user_progress"), createTableCell("user_id, material_id"), createTableCell("Menandai materi yang sudah diselesaikan (UNIQUE constraint)")] }),
            new TableRow({ children: [createTableCell("user_test_results"), createTableCell("user_id, material_id, score, is_passed"), createTableCell("Menyimpan skor test dan status lulus (≥90)")] }),
          ],
        }),

        pageBreakPara(),

        heading2("2.5 Struktur Direktori Proyek"),
        para("Berikut adalah struktur direktori utama proyek LokA:"),
        emptyLine(),
        para("LokA-main/", { bold: true }),
        para("├── src/"),
        para("│   ├── app/                          # Halaman aplikasi (file-based routing)"),
        para("│   │   ├── _layout.tsx               # Root layout & auth guard"),
        para("│   │   ├── index.tsx                  # Landing page"),
        para("│   │   ├── login.tsx                  # Halaman login"),
        para("│   │   ├── register.tsx               # Halaman registrasi"),
        para("│   │   ├── checkout.tsx               # Halaman pembayaran"),
        para("│   │   ├── admin/                     # Panel Admin"),
        para("│   │   │   ├── _layout.tsx            # Admin layout (sidebar/bottom nav)"),
        para("│   │   │   ├── index.tsx              # Dashboard admin"),
        para("│   │   │   ├── users.tsx              # Manajemen pengguna"),
        para("│   │   │   ├── payments.tsx           # Verifikasi pembayaran"),
        para("│   │   │   ├── documents.tsx          # Verifikasi dokumen"),
        para("│   │   │   ├── materials/             # CRUD materi"),
        para("│   │   │   └── questions/             # CRUD soal test"),
        para("│   │   └── dashboard/                 # Panel Siswa"),
        para("│   │       ├── _layout.tsx            # Dashboard layout"),
        para("│   │       ├── index.tsx              # Dashboard siswa"),
        para("│   │       ├── profile.tsx            # Profil pengguna"),
        para("│   │       ├── upload-documents.tsx   # Upload dokumen"),
        para("│   │       ├── materials/             # Daftar & detail materi"),
        para("│   │       └── test/                  # Test online"),
        para("│   ├── components/                    # Komponen reusable"),
        para("│   ├── constants/                     # Konstanta tema"),
        para("│   ├── hooks/                         # Custom hooks"),
        para("│   ├── lib/                           # Konfigurasi Supabase"),
        para("│   └── global.css                     # Stylesheet global"),
        para("├── assets/                            # Gambar & ikon"),
        para("├── supabase_schema.sql                # Skema database utama"),
        para("├── alter_schema_courses.sql           # Migrasi tambahan tabel courses"),
        para("├── app.json                           # Konfigurasi Expo"),
        para("├── package.json                       # Dependencies"),
        para("└── tsconfig.json                      # Konfigurasi TypeScript"),
      ],
    },

    // ==================== BAB III: IMPLEMENTASI ====================
    {
      properties: {
        page: {
          margin: { top: convertInchesToTwip(1), bottom: convertInchesToTwip(1), left: convertInchesToTwip(1.5), right: convertInchesToTwip(1) },
        },
      },
      children: [
        heading1("BAB III"),
        heading1("IMPLEMENTASI"),
        emptyLine(),

        heading2("3.1 Fitur Sisi Publik (Website & Mobile)"),
        para("Fitur sisi publik adalah halaman-halaman yang dapat diakses tanpa perlu login. Berikut adalah fitur-fitur yang diimplementasikan:"),
        emptyLine(),

        heading3("3.1.1 Landing Page (index.tsx)"),
        para("Landing page merupakan halaman utama yang menjadi wajah aplikasi LokA. Halaman ini terdiri dari 4 bagian utama:"),
        bullet("Hero Section: Menampilkan headline utama \"Wujudkan Karir Internasionalmu Bersama LPK LokA Indonesia\" dengan deskripsi singkat dan tombol CTA (Call to Action) untuk mendaftar."),
        bullet("Section Program: Menampilkan daftar kursus yang tersedia beserta harga, diambil secara dinamis dari database Supabase (tabel courses)."),
        bullet("Section Tentang Kami: Menampilkan informasi tentang keunggulan LPK LokA Indonesia."),
        bullet("Section Kontak: Formulir kontak dengan field nama, email, dan pesan."),
        para("Navigasi header bersifat session-aware — menampilkan tombol \"Masuk\" dan \"Daftar\" untuk pengguna yang belum login, serta tombol \"Ke Dashboard\" untuk pengguna yang sudah terautentikasi. Halaman ini mendukung smooth scroll ke setiap section."),
        emptyLine(),

        heading3("3.1.2 Halaman Login (login.tsx)"),
        para("Halaman login menyediakan autentikasi menggunakan email dan password melalui Supabase Auth. Fitur yang diimplementasikan:"),
        bullet("Form login dengan input email dan password."),
        bullet("Autentikasi menggunakan supabase.auth.signInWithPassword()."),
        bullet("Role-based routing setelah login berhasil: Admin diarahkan ke /admin, user aktif ke /dashboard, user tidak aktif ke /checkout."),
        bullet("Fitur lupa password menggunakan supabase.auth.resetPasswordForEmail()."),
        bullet("Link navigasi ke halaman registrasi bagi pengguna baru."),
        emptyLine(),

        heading3("3.1.3 Halaman Registrasi (register.tsx)"),
        para("Halaman registrasi memungkinkan pengguna baru membuat akun. Fitur yang diimplementasikan:"),
        bullet("Form registrasi dengan field: Nama Lengkap, Email, Password, dan Konfirmasi Password."),
        bullet("Pemilihan program kursus — menampilkan daftar kursus dari database dengan harga masing-masing dalam format toggle button."),
        bullet("Validasi konfirmasi password."),
        bullet("Registrasi menggunakan supabase.auth.signUp() dengan metadata full_name dan course_id."),
        bullet("Redirect otomatis ke halaman checkout setelah registrasi berhasil."),
        emptyLine(),

        heading3("3.1.4 Halaman Checkout / Pembayaran (checkout.tsx)"),
        para("Halaman checkout menangani seluruh proses pembayaran pengguna. Fitur yang diimplementasikan:"),
        bullet("Ringkasan pesanan yang menampilkan nama kursus dan harga."),
        bullet("Tiga pilihan metode pembayaran: Bank Transfer (dengan detail rekening), DANA (dengan nomor tujuan), dan QRIS (dengan kode QR)."),
        bullet("Upload bukti pembayaran menggunakan expo-document-picker (mendukung gambar dan PDF)."),
        bullet("Upload file ke Supabase Storage bucket 'documents' pada path payment-proofs/."),
        bullet("Pembuatan record pembayaran di tabel payments dengan status 'pending'."),
        bullet("Tampilan konfirmasi sukses setelah pembayaran berhasil disubmit."),
        bullet("Tombol batal dengan smart routing (kembali, dashboard, atau sign out + landing)."),
        emptyLine(),

        heading2("3.2 Fitur Sisi User (Dashboard Siswa)"),
        para("Dashboard siswa adalah area yang hanya dapat diakses oleh user yang sudah login dan memiliki akun aktif (is_active = true). Area ini menggunakan layout responsif dengan sidebar di desktop dan bottom navigation di mobile."),
        emptyLine(),

        heading3("3.2.1 Dashboard Utama (dashboard/index.tsx)"),
        para("Dashboard utama siswa menampilkan ringkasan progres pembelajaran secara komprehensif:"),
        bullet("Banner selamat datang dengan nama pengguna."),
        bullet("Tiga metrik progres: Progres Materi (%), Progres Dokumen (%), dan Progres Keseluruhan (%)."),
        bullet("Alert notifikasi jika dokumen yang diunggah kurang dari 10 dokumen."),
        bullet("Daftar materi selanjutnya (maksimal 5 materi yang belum diselesaikan)."),
        bullet("Daftar materi yang baru diselesaikan (3 terakhir)."),
        bullet("Kartu informasi langganan dengan sisa hari berlangganan."),
        bullet("Fitur perpanjangan langganan."),
        para("Dashboard mengambil data dari multiple tabel (profiles, courses, materials, user_progress, documents) dan menghitung progres secara real-time."),
        emptyLine(),

        heading3("3.2.2 Halaman Materi (dashboard/materials/)"),
        para("Fitur pembelajaran materi terdiri dari dua halaman:"),
        emptyLine(),
        boldPara("a. Daftar Materi (index.tsx): ", "Menampilkan semua modul kursus dalam bentuk card grid. Setiap kartu menampilkan nomor modul, judul, durasi, dan status. Sistem sequential unlock memastikan user harus menyelesaikan materi secara berurutan — hanya satu materi \"aktif\" pada satu waktu. Tiga status: Selesai (hijau), Belum (oranye), dan Terkunci (abu-abu)."),
        emptyLine(),
        boldPara("b. Detail Materi ([id].tsx): ", "Halaman detail materi menampilkan video YouTube yang di-embed (menggunakan iframe untuk web dan WebView untuk native), deskripsi materi, serta tombol CTA \"Mulai Test Online\" yang mengarahkan ke halaman test. Terdapat juga link navigasi ke materi berikutnya. Pengecekan lock dilakukan melalui verifikasi progres materi sebelumnya."),
        emptyLine(),

        heading3("3.2.3 Test Online (dashboard/test/[id].tsx)"),
        para("Fitur test online merupakan sistem evaluasi untuk mengukur pemahaman siswa terhadap materi. Fitur yang diimplementasikan:"),
        bullet("Mengambil soal-soal dan pilihan jawaban dari tabel questions dan options berdasarkan material_id."),
        bullet("Pengacakan urutan jawaban menggunakan algoritma Fisher-Yates shuffle untuk menjaga integritas test."),
        bullet("Pelacakan jawaban yang dipilih dalam state."),
        bullet("Tombol submit dinonaktifkan hingga semua soal dijawab."),
        bullet("Perhitungan skor otomatis: (jawaban benar / total soal) × 100."),
        bullet("Passing grade: 90 dari 100."),
        bullet("Jika lulus: data disimpan ke user_test_results dan user_progress (membuka materi selanjutnya)."),
        bullet("Tampilan hasil: skor, pesan lulus/gagal, opsi retry (jika gagal), review materi, dan kembali ke daftar."),
        emptyLine(),

        heading3("3.2.4 Upload Dokumen (dashboard/upload-documents.tsx)"),
        para("Halaman upload dokumen menyediakan antarmuka untuk mengunggah 10 jenis dokumen persyaratan sertifikasi:"),
        bullet("KTP (Kartu Tanda Penduduk)"),
        bullet("KK (Kartu Keluarga)"),
        bullet("Akta Kelahiran"),
        bullet("Ijazah/SKL (Surat Keterangan Lulus)"),
        bullet("SKCK (Surat Keterangan Catatan Kepolisian)"),
        bullet("Paspor (opsional)"),
        bullet("Pasfoto"),
        bullet("Surat Izin Orang Tua"),
        bullet("Surat Keterangan Sehat"),
        bullet("NPWP (opsional)"),
        para("Fitur meliputi progress bar menunjukkan jumlah dokumen yang telah diunggah, upload file menggunakan expo-document-picker, logika upsert (update jika sudah ada, insert jika baru), pelacakan status per dokumen (pending/approved/rejected), dan tombol upload dinonaktifkan untuk dokumen yang sudah disetujui."),
        emptyLine(),

        heading3("3.2.5 Profil Pengguna (dashboard/profile.tsx)"),
        para("Halaman profil menampilkan informasi akun pengguna dan manajemen password:"),
        bullet("Informasi profil: nama lengkap, email, nomor telepon, program kursus yang diikuti, status keanggotaan, dan tanggal berakhir langganan."),
        bullet("Form ganti password: input password baru dan konfirmasi, menggunakan supabase.auth.updateUser()."),
        bullet("Kirim link reset password via email menggunakan supabase.auth.resetPasswordForEmail()."),
        emptyLine(),

        heading2("3.3 Fitur Sisi Admin (Admin Panel)"),
        para("Admin panel adalah area khusus yang hanya dapat diakses oleh pengguna dengan role 'admin'. Area ini menggunakan layout dengan sidebar berwarna navy gelap (#1E293B) di desktop dan bottom navigation di mobile."),
        emptyLine(),

        heading3("3.3.1 Dashboard Admin (admin/index.tsx)"),
        para("Dashboard admin menampilkan ringkasan statistik keseluruhan platform:"),
        bullet("4 kartu statistik: Total Siswa, Total Pendapatan (dari pembayaran yang disetujui), Pembayaran Pending, dan Total Materi."),
        bullet("Tabel 5 siswa terdaftar terbaru dengan informasi nama, email, tanggal daftar, dan status aktif/tidak aktif."),
        bullet("Link \"Lihat Semua\" untuk navigasi ke halaman manajemen pengguna."),
        emptyLine(),

        heading3("3.3.2 Manajemen Pengguna (admin/users.tsx)"),
        para("Halaman manajemen pengguna menyediakan kontrol penuh atas akun siswa:"),
        bullet("Daftar seluruh pengguna dalam format tabel data."),
        bullet("Pencarian pengguna berdasarkan nama atau email (client-side filtering)."),
        bullet("Toggle status aktif/tidak aktif pengguna dengan satu ketukan."),
        bullet("Perpanjangan langganan (+1 tahun) dengan konfirmasi dialog."),
        bullet("Tampilan badge role (user/admin) dan status (aktif/tidak aktif)."),
        emptyLine(),

        heading3("3.3.3 Verifikasi Pembayaran (admin/payments.tsx)"),
        para("Halaman verifikasi pembayaran memungkinkan admin memeriksa dan memproses pembayaran siswa:"),
        bullet("Daftar semua pembayaran dengan informasi pengguna (nama, email), metode pembayaran, jumlah, dan tanggal."),
        bullet("Tombol \"Lihat Bukti Transfer\" untuk melihat gambar bukti pembayaran."),
        bullet("Aksi Setujui: mengubah status pembayaran menjadi 'approved', mengaktifkan akun pengguna (is_active: true), dan memperpanjang subscription_end_date selama 1 tahun."),
        bullet("Aksi Tolak: mengubah status pembayaran menjadi 'rejected'."),
        bullet("Status badge berwarna: Pending (kuning), Approved (hijau), Rejected (merah)."),
        emptyLine(),

        heading3("3.3.4 Verifikasi Dokumen (admin/documents.tsx)"),
        para("Halaman verifikasi dokumen menyediakan antarmuka untuk memeriksa dokumen persyaratan:"),
        bullet("Daftar semua dokumen yang diunggah dengan informasi pengguna, jenis dokumen, dan tanggal upload."),
        bullet("Tombol \"Lihat Dokumen\" untuk membuka file dokumen."),
        bullet("Aksi Valid (approve) dan Tolak (reject) dengan dialog konfirmasi."),
        bullet("Status badge berwarna sesuai status verifikasi."),
        emptyLine(),

        heading3("3.3.5 Manajemen Materi (admin/materials/)"),
        para("CRUD lengkap untuk materi pembelajaran:"),
        bullet("Halaman daftar materi dengan filter berdasarkan kursus, tabel data dengan kolom urutan, judul, kursus, dan durasi."),
        bullet("Form tambah/edit materi: pemilihan kursus, judul, deskripsi, URL video YouTube, durasi (menit), dan urutan tampil."),
        bullet("Aksi edit dan hapus per materi."),
        emptyLine(),

        heading3("3.3.6 Manajemen Soal (admin/questions/)"),
        para("CRUD lengkap untuk bank soal test:"),
        bullet("Halaman daftar soal dengan filter 2 level: filter kursus → filter materi."),
        bullet("Form tambah/edit soal: pilih kursus dan materi, input teks pertanyaan, 4 pilihan jawaban dengan radio button untuk menandai jawaban benar."),
        bullet("Logika update: menghapus options lama dan memasukkan yang baru (delete-then-insert)."),
        emptyLine(),

        heading2("3.4 Keamanan dan Otorisasi"),
        para("Aplikasi LokA mengimplementasikan beberapa lapisan keamanan:"),
        emptyLine(),
        heading3("3.4.1 Row Level Security (RLS)"),
        para("Setiap tabel di database dilengkapi dengan policy RLS yang memastikan:"),
        bullet("User hanya dapat membaca dan memodifikasi data miliknya sendiri."),
        bullet("Admin memiliki akses penuh ke semua data pada tabel yang relevan."),
        bullet("Data kursus dan materi dapat dibaca oleh semua pengguna terautentikasi."),
        emptyLine(),

        heading3("3.4.2 Route Protection"),
        para("Proteksi rute diimplementasikan di Root Layout (_layout.tsx):"),
        bullet("Pengguna yang belum login diblokir dari /dashboard dan /admin dan diarahkan ke /login."),
        bullet("Pengguna non-admin diblokir dari area /admin."),
        bullet("Pengguna tidak aktif diblokir dari /dashboard dan diarahkan ke /checkout."),
        bullet("Pengguna yang sudah login diarahkan otomatis dari halaman publik ke area yang sesuai."),
        emptyLine(),

        heading3("3.4.3 Platform-Aware Security"),
        para("Konfigurasi Supabase disesuaikan untuk multi-platform:"),
        bullet("Web: menggunakan localStorage untuk penyimpanan sesi dengan pengecekan typeof window."),
        bullet("Native (Android/iOS): menggunakan AsyncStorage untuk penyimpanan sesi."),
        bullet("Deteksi session URL dinonaktifkan (detectSessionInUrl: false) untuk mencegah masalah pada platform native."),
      ],
    },

    // ==================== BAB IV: SCREENSHOT APLIKASI ====================
    {
      properties: {
        page: {
          margin: { top: convertInchesToTwip(1), bottom: convertInchesToTwip(1), left: convertInchesToTwip(1.5), right: convertInchesToTwip(1) },
        },
      },
      children: [
        heading1("BAB IV"),
        heading1("SCREENSHOT APLIKASI"),
        emptyLine(),
        para("Berikut adalah screenshot dari berbagai halaman aplikasi LokA yang menunjukkan tampilan antarmuka pengguna:"),
        emptyLine(),

        heading2("4.1 Landing Page"),
        para("Halaman utama yang menampilkan informasi program, keunggulan, dan formulir kontak LPK LokA Indonesia."),
        ...(landingImg ? imageBlock(landingImg, 550, 350, "Gambar 4.1 — Halaman Landing Page LokA") : [para("[Screenshot Landing Page]")]),

        heading2("4.2 Halaman Login"),
        para("Form autentikasi pengguna dengan email dan password, dilengkapi fitur lupa password."),
        ...(loginImg ? imageBlock(loginImg, 450, 350, "Gambar 4.2 — Halaman Login") : [para("[Screenshot Login]")]),

        pageBreakPara(),

        heading2("4.3 Halaman Registrasi"),
        para("Form pendaftaran akun baru dengan pemilihan program kursus dan harga."),
        ...(registerImg ? imageBlock(registerImg, 450, 380, "Gambar 4.3 — Halaman Registrasi") : [para("[Screenshot Register]")]),

        heading2("4.4 Halaman Checkout / Pembayaran"),
        para("Halaman pembayaran dengan pilihan metode (Bank Transfer, DANA, QRIS) dan upload bukti bayar."),
        ...(checkoutImg ? imageBlock(checkoutImg, 450, 350, "Gambar 4.4 — Halaman Checkout Pembayaran") : [para("[Screenshot Checkout]")]),

        pageBreakPara(),

        heading2("4.5 Dashboard Siswa"),
        para("Dashboard utama siswa menampilkan progres pembelajaran, materi, dokumen, dan informasi langganan."),
        ...(userDashImg ? imageBlock(userDashImg, 550, 350, "Gambar 4.5 — Dashboard Siswa") : [para("[Screenshot Dashboard Siswa]")]),

        heading2("4.6 Dashboard Admin"),
        para("Panel admin dengan statistik pengguna, pendapatan, pembayaran pending, dan daftar siswa terbaru."),
        ...(adminDashImg ? imageBlock(adminDashImg, 550, 350, "Gambar 4.6 — Dashboard Admin") : [para("[Screenshot Dashboard Admin]")]),

        pageBreakPara(),

        heading2("4.7 Halaman Materi Pembelajaran"),
        para("Daftar modul kursus dengan status sequential unlock (Selesai, Belum, Terkunci)."),
        ...(materialsImg ? imageBlock(materialsImg, 550, 350, "Gambar 4.7 — Halaman Daftar Materi") : [para("[Screenshot Materi]")]),
      ],
    },

    // ==================== BAB V: PENGUJIAN ====================
    {
      properties: {
        page: {
          margin: { top: convertInchesToTwip(1), bottom: convertInchesToTwip(1), left: convertInchesToTwip(1.5), right: convertInchesToTwip(1) },
        },
      },
      children: [
        heading1("BAB V"),
        heading1("PENGUJIAN"),
        emptyLine(),

        heading2("5.1 Pengujian Fungsional"),
        para("Pengujian fungsional dilakukan untuk memastikan setiap fitur berjalan sesuai dengan spesifikasi. Berikut hasil pengujian:"),
        emptyLine(),

        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({
              children: [
                createTableCell("No", { bold: true, shading: "D4A574", width: 5 }),
                createTableCell("Fitur yang Diuji", { bold: true, shading: "D4A574", width: 25 }),
                createTableCell("Skenario Pengujian", { bold: true, shading: "D4A574", width: 40 }),
                createTableCell("Hasil", { bold: true, shading: "D4A574", width: 10 }),
                createTableCell("Status", { bold: true, shading: "D4A574", width: 10 }),
              ],
            }),
            new TableRow({ children: [createTableCell("1"), createTableCell("Registrasi Akun"), createTableCell("User mendaftar dengan data valid dan memilih kursus"), createTableCell("Berhasil"), createTableCell("✅ Pass")] }),
            new TableRow({ children: [createTableCell("2"), createTableCell("Login"), createTableCell("User login dengan email dan password yang benar"), createTableCell("Berhasil"), createTableCell("✅ Pass")] }),
            new TableRow({ children: [createTableCell("3"), createTableCell("Role-based Routing"), createTableCell("Admin diarahkan ke /admin, user aktif ke /dashboard"), createTableCell("Berhasil"), createTableCell("✅ Pass")] }),
            new TableRow({ children: [createTableCell("4"), createTableCell("Checkout Pembayaran"), createTableCell("User memilih metode, upload bukti, dan submit pembayaran"), createTableCell("Berhasil"), createTableCell("✅ Pass")] }),
            new TableRow({ children: [createTableCell("5"), createTableCell("Verifikasi Pembayaran"), createTableCell("Admin approve pembayaran, akun user teraktivasi"), createTableCell("Berhasil"), createTableCell("✅ Pass")] }),
            new TableRow({ children: [createTableCell("6"), createTableCell("Akses Materi"), createTableCell("User membuka materi berurutan, video YouTube tampil"), createTableCell("Berhasil"), createTableCell("✅ Pass")] }),
            new TableRow({ children: [createTableCell("7"), createTableCell("Sequential Unlock"), createTableCell("Materi terkunci sampai materi sebelumnya lulus test"), createTableCell("Berhasil"), createTableCell("✅ Pass")] }),
            new TableRow({ children: [createTableCell("8"), createTableCell("Test Online"), createTableCell("User mengerjakan soal, skor dihitung, jawaban diacak"), createTableCell("Berhasil"), createTableCell("✅ Pass")] }),
            new TableRow({ children: [createTableCell("9"), createTableCell("Upload Dokumen"), createTableCell("User mengunggah 10 jenis dokumen persyaratan"), createTableCell("Berhasil"), createTableCell("✅ Pass")] }),
            new TableRow({ children: [createTableCell("10"), createTableCell("Verifikasi Dokumen"), createTableCell("Admin approve/reject dokumen user"), createTableCell("Berhasil"), createTableCell("✅ Pass")] }),
            new TableRow({ children: [createTableCell("11"), createTableCell("Manajemen Materi"), createTableCell("Admin CRUD materi (tambah, edit, hapus)"), createTableCell("Berhasil"), createTableCell("✅ Pass")] }),
            new TableRow({ children: [createTableCell("12"), createTableCell("Manajemen Soal"), createTableCell("Admin CRUD soal test (tambah, edit, hapus)"), createTableCell("Berhasil"), createTableCell("✅ Pass")] }),
            new TableRow({ children: [createTableCell("13"), createTableCell("Manajemen User"), createTableCell("Admin toggle status aktif, perpanjang langganan"), createTableCell("Berhasil"), createTableCell("✅ Pass")] }),
            new TableRow({ children: [createTableCell("14"), createTableCell("Lupa Password"), createTableCell("User reset password via email"), createTableCell("Berhasil"), createTableCell("✅ Pass")] }),
            new TableRow({ children: [createTableCell("15"), createTableCell("Route Protection"), createTableCell("User tidak aktif diblokir dari dashboard"), createTableCell("Berhasil"), createTableCell("✅ Pass")] }),
          ],
        }),
        emptyLine(),

        heading2("5.2 Pengujian Responsivitas"),
        para("Pengujian responsivitas dilakukan pada berbagai ukuran layar untuk memastikan tampilan optimal:"),
        emptyLine(),

        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({
              children: [
                createTableCell("Platform", { bold: true, shading: "D4A574", width: 20 }),
                createTableCell("Breakpoint", { bold: true, shading: "D4A574", width: 20 }),
                createTableCell("Layout", { bold: true, shading: "D4A574", width: 30 }),
                createTableCell("Status", { bold: true, shading: "D4A574", width: 15 }),
              ],
            }),
            new TableRow({ children: [createTableCell("Desktop Web"), createTableCell("≥ 768px"), createTableCell("Sidebar navigation, multi-column grid"), createTableCell("✅ Pass")] }),
            new TableRow({ children: [createTableCell("Tablet"), createTableCell("≥ 768px"), createTableCell("Sidebar navigation, adaptif grid"), createTableCell("✅ Pass")] }),
            new TableRow({ children: [createTableCell("Mobile Web"), createTableCell("< 768px"), createTableCell("Bottom tab navigation, single column"), createTableCell("✅ Pass")] }),
            new TableRow({ children: [createTableCell("Android (Native)"), createTableCell("< 768px"), createTableCell("Bottom tab navigation, full-width"), createTableCell("✅ Pass")] }),
            new TableRow({ children: [createTableCell("iOS (Native)"), createTableCell("< 768px"), createTableCell("Bottom tab navigation, safe area"), createTableCell("✅ Pass")] }),
          ],
        }),
      ],
    },

    // ==================== BAB VI: KESIMPULAN DAN SARAN ====================
    {
      properties: {
        page: {
          margin: { top: convertInchesToTwip(1), bottom: convertInchesToTwip(1), left: convertInchesToTwip(1.5), right: convertInchesToTwip(1) },
        },
      },
      children: [
        heading1("BAB VI"),
        heading1("KESIMPULAN DAN SARAN"),
        emptyLine(),

        heading2("6.1 Kesimpulan"),
        para("Berdasarkan proses pengembangan dan pengujian yang telah dilakukan, dapat disimpulkan bahwa:"),
        emptyLine(),
        bullet("Aplikasi LokA berhasil dikembangkan sebagai platform e-learning cross-platform yang berjalan pada web browser, Android, dan iOS menggunakan satu codebase berbasis Expo React Native."),
        bullet("Sistem autentikasi dan otorisasi berbasis role (user dan admin) berhasil diimplementasikan dengan baik menggunakan Supabase Auth dan Row Level Security (RLS) pada PostgreSQL."),
        bullet("Alur bisnis utama (Registrasi → Pembayaran → Verifikasi → Pembelajaran → Evaluasi → Sertifikasi) telah terintegrasi secara penuh dalam satu platform."),
        bullet("Fitur pembelajaran dengan sequential unlock dan test online (passing grade 90/100) berhasil diimplementasikan untuk memastikan kualitas pemahaman siswa."),
        bullet("Panel admin menyediakan kontrol penuh untuk manajemen pengguna, materi, soal, pembayaran, dan dokumen."),
        bullet("Desain responsif berhasil diterapkan dengan breakpoint 768px, menyesuaikan layout antara sidebar (desktop) dan bottom navigation (mobile)."),
        bullet("Backend-as-a-Service (Supabase) terbukti efektif sebagai solusi backend yang menyediakan Authentication, Database, dan Storage tanpa perlu membangun server custom."),
        emptyLine(),

        heading2("6.2 Saran"),
        para("Untuk pengembangan selanjutnya, beberapa saran yang dapat diimplementasikan:"),
        emptyLine(),
        bullet("Implementasi push notification untuk menginformasikan status pembayaran, dokumen, dan pengingat materi kepada pengguna."),
        bullet("Penambahan fitur chat atau forum diskusi antara siswa dan instruktur."),
        bullet("Integrasi payment gateway otomatis (Midtrans, Xendit) untuk menggantikan verifikasi manual bukti pembayaran."),
        bullet("Penambahan fitur sertifikat digital yang dapat diunduh setelah menyelesaikan seluruh materi dan dokumen."),
        bullet("Implementasi analytics dan reporting yang lebih detail untuk admin (grafik, tren, ekspor data)."),
        bullet("Penambahan fitur multi-bahasa (internationalization) untuk mendukung peserta dari berbagai negara."),
        bullet("Optimasi performa dengan lazy loading, caching, dan pagination pada daftar data yang besar."),
        bullet("Penambahan fitur offline mode untuk mengakses materi yang sudah diunduh tanpa koneksi internet."),
        bullet("Implementasi unit testing dan integration testing secara otomatis."),
      ],
    },
  ],
});

// Generate docx
(async () => {
  const buffer = await Packer.toBuffer(doc);
  const outputPath = path.join("c:\\Users\\USER\\OneDrive\\Documents\\LokA-main", "Laporan_Final_Project_LokA.docx");
  fs.writeFileSync(outputPath, buffer);
  console.log("Document generated successfully at: " + outputPath);
})();
