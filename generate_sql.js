const fs = require('fs');

const materialsData = [
  {
    title: "1. Pengantar Digital Marketing",
    desc: "Memahami konsep dasar, manfaat, dan evolusi pemasaran digital di era modern.",
    questions: [
      {
        q: "Apa kepanjangan dari ROI dalam konteks bisnis dan pemasaran?",
        opts: [
          "Return on Investment (Tingkat pengembalian investasi)",
          "Rate of Interest (Suku bunga pinjaman pemasaran)",
          "Return on Influence (Dampak pengaruh media sosial)",
          "Risk of Inactivity (Kerugian akibat tidak beriklan)"
        ]
      },
      {
        q: "Apa perbedaan paling mendasar antara pemasaran digital dan pemasaran tradisional?",
        opts: [
          "Kemampuan mengukur efektivitas kampanye secara real-time dan akurat",
          "Biaya pemasaran digital selalu lebih mahal daripada media cetak",
          "Pemasaran digital tidak memerlukan strategi atau riset audiens",
          "Pemasaran tradisional hanya bisa dilakukan di wilayah pedesaan saja"
        ]
      },
      {
        q: "Tahapan pertama dalam proses corong pemasaran (Marketing Funnel) adalah...",
        opts: [
          "Awareness (Kesadaran merek)",
          "Consideration (Pertimbangan pembelian)",
          "Conversion (Keputusan transaksi)",
          "Retention (Kesetiaan pelanggan)"
        ]
      },
      {
        q: "Metrik mana yang mengukur persentase orang yang mengklik iklan dari total yang melihat?",
        opts: [
          "Click-Through Rate (CTR)",
          "Cost Per Click (CPC)",
          "Cost Per Mille (CPM)",
          "Conversion Rate (CR)"
        ]
      },
      {
        q: "Manakah saluran pemasaran berikut yang masuk dalam kategori 'Owned Media'?",
        opts: [
          "Website resmi perusahaan",
          "Iklan berbayar di Google Search",
          "Ulasan produk oleh blogger independen",
          "Postingan influencer tentang brand"
        ]
      },
      {
        q: "Apa yang dimaksud dengan Inbound Marketing?",
        opts: [
          "Menarik pelanggan secara organik melalui konten edukatif dan bernilai",
          "Membeli daftar email pihak ketiga untuk mengirimkan pesan promosi",
          "Melakukan panggilan telepon langsung ke calon konsumen baru",
          "Memasang papan reklame (billboard) di jalan-jalan protokol"
        ]
      },
      {
        q: "Apa peran utama dari Call to Action (CTA) dalam kampanye pemasaran?",
        opts: [
          "Mengarahkan audiens untuk mengambil tindakan tertentu",
          "Mengurangi biaya pengeluaran iklan harian",
          "Membuat desain landing page terlihat berwarna",
          "Mempercepat proses load data di database"
        ]
      },
      {
        q: "Bagaimana cara menghitung Conversion Rate pada sebuah website?",
        opts: [
          "(Jumlah transaksi / Jumlah total pengunjung) x 100%",
          "(Jumlah klik iklan / Jumlah impresi iklan) x 100%",
          "(Pendapatan kotor - Pengeluaran iklan) x 100%",
          "(Jumlah pengunjung baru / Jumlah pengunjung lama) x 100%"
        ]
      },
      {
        q: "Keuntungan utama dari 'Earned Media' (ulasan pelanggan, rekomendasi) adalah...",
        opts: [
          "Memiliki tingkat kepercayaan (trust) yang sangat tinggi di mata konsumen",
          "Dapat dikontrol secara penuh isi pesannya oleh pemilik brand",
          "Memerlukan biaya anggaran iklan yang besar untuk menjalankannya",
          "Dapat langsung menjamin peningkatan penjualan hingga 500%"
        ]
      },
      {
        q: "Apa kepanjangan dari KPI yang sering digunakan untuk mengukur kinerja kampanye?",
        opts: [
          "Key Performance Indicator",
          "Key Product Integration",
          "Knowledge Process Index",
          "Key Promotion Initiative"
        ]
      }
    ]
  },
  {
    title: "2. Riset Pasar & Analisis Audiens",
    desc: "Cara menentukan target pasar, membuat buyer persona, dan menganalisis kompetitor.",
    questions: [
      {
        q: "Apa yang dimaksud dengan 'Buyer Persona'?",
        opts: [
          "Representasi semi-fiktif pelanggan ideal berdasarkan data nyata riset pasar",
          "Daftar nama kompetitor terdekat yang menjual produk serupa",
          "Semua orang yang kebetulan lewat di depan toko fisik perusahaan",
          "Sistem otomatisasi untuk melacak pengiriman produk ke konsumen"
        ]
      },
      {
        q: "Analisis SWOT terdiri dari empat aspek utama, yaitu...",
        opts: [
          "Strengths, Weaknesses, Opportunities, Threats",
          "Strategies, Warnings, Objectives, Timeline",
          "Sales, Website, Optimization, Tracking",
          "Segmenting, Weaknesses, Operations, Target"
        ]
      },
      {
        q: "Contoh dari riset pasar primer (primary research) adalah...",
        opts: [
          "Melakukan wawancara langsung dan menyebarkan kuesioner ke calon pembeli",
          "Membaca artikel industri yang diterbitkan di portal berita ekonomi",
          "Mengunduh laporan tren pasar tahunan yang dirilis oleh agensi riset",
          "Menganalisis data laporan keuangan kompetitor yang ada di internet"
        ]
      },
      {
        q: "Segmentasi audiens berdasarkan usia, jenis kelamin, dan tingkat pendapatan disebut...",
        opts: [
          "Demografis",
          "Psikografis",
          "Geografis",
          "Perilaku (Behavioral)"
        ]
      },
      {
        q: "Apa tujuan utama melakukan riset kompetitor (competitor analysis)?",
        opts: [
          "Mengidentifikasi celah pasar, keunggulan, serta kelemahan pesaing",
          "Meniru secara persis seluruh taktik dan menyalin logo mereka",
          "Memaksa kompetitor untuk menutup bisnis mereka secepatnya",
          "Membeli saham mayoritas kompetitor agar tidak bersaing lagi"
        ]
      },
      {
        q: "Segmentasi psikografis berfokus pada analisis variabel...",
        opts: [
          "Nilai hidup, minat, gaya hidup, kepribadian, dan opini",
          "Lokasi tempat tinggal, kode pos, dan iklim wilayah",
          "Frekuensi penggunaan produk dan loyalitas terhadap brand",
          "Rentang usia, pekerjaan, status pernikahan, dan tingkat edukasi"
        ]
      },
      {
        q: "Alat gratis dari Google untuk menganalisis popularitas kata kunci pencarian dari waktu ke waktu adalah...",
        opts: [
          "Google Trends",
          "Google Maps",
          "Google Drive",
          "Google Fonts"
        ]
      },
      {
        q: "Apa karakteristik utama dari metode riset kualitatif?",
        opts: [
          "Menggali alasan mendalam, opini, dan motivasi melalui wawancara/FGD",
          "Menghitung data statistik deskriptif dari ribuan sampel responden",
          "Menghitung grafik pengembalian laba investasi secara matematika",
          "Menguji performa server hosting menggunakan bahasa pemrograman"
        ]
      },
      {
        q: "Apa arti dari metrik TAM (Total Addressable Market) dalam riset pasar?",
        opts: [
          "Total peluang permintaan pasar secara keseluruhan untuk suatu produk",
          "Jumlah konsumen yang dipastikan membeli produk dalam 1 hari",
          "Biaya maksimal untuk memproduksi produk di pabrik",
          "Persentase pangsa pasar yang berhasil direbut dari kompetitor utama"
        ]
      },
      {
        q: "Mengapa riset pasar harus dilakukan sebelum meluncurkan produk baru?",
        opts: [
          "Meminimalkan risiko kegagalan produk dengan memvalidasi kebutuhan konsumen",
          "Hanya agar proses peluncuran produk terkesan lebih keren",
          "Karena diwajibkan oleh asosiasi pengusaha internasional",
          "Menghabiskan dana riset dan pengembangan sebelum akhir tahun fiskal"
        ]
      }
    ]
  },
  {
    title: "3. Social Media Marketing",
    desc: "Membangun brand awareness dan engagement melalui Instagram, TikTok, dan LinkedIn.",
    questions: [
      {
        q: "Bagaimana cara menghitung Engagement Rate (ER) secara umum di media sosial?",
        opts: [
          "(Total Interaksi / Total Followers) x 100%",
          "(Total Klik / Total Tayangan Iklan) x 100%",
          "(Total Pengikut Baru - Total Pengikut Lama) / Hari",
          "(Total Penjualan / Biaya Iklan Sosial Media) x 100%"
        ]
      },
      {
        q: "Dalam social media marketing, apa yang dimaksud dengan UGC?",
        opts: [
          "User Generated Content (Konten yang dibuat oleh audiens/pengguna)",
          "User Group Customization (Segmentasi grup pengguna media sosial)",
          "Universal Graphical Capture (Format video standar media sosial)",
          "Utility Growth Control (Sistem optimasi postingan organik)"
        ]
      },
      {
        q: "Platform media sosial mana yang paling relevan untuk strategi B2B (Business-to-Business) marketing?",
        opts: [
          "LinkedIn",
          "TikTok",
          "Instagram",
          "Pinterest"
        ]
      },
      {
        q: "Apa fungsi utama dari fitur algoritma media sosial di feed pengguna?",
        opts: [
          "Menampilkan konten yang dinilai paling relevan dengan minat pengguna",
          "Mengurutkan postingan secara kronologis berdasarkan waktu upload saja",
          "Menghapus secara otomatis postingan yang tidak mendapatkan like",
          "Menampilkan iklan berbayar secara acak tanpa segmentasi audiens"
        ]
      },
      {
        q: "Jenis konten apa yang paling mendominasi jangkauan (reach) organik di TikTok dan Instagram Reels?",
        opts: [
          "Video pendek vertikal dengan musik tren",
          "Foto produk statis resolusi tinggi",
          "Artikel blog panjang berbentuk link eksternal",
          "Gambar infografis berbasis teks padat"
        ]
      },
      {
        q: "Apa yang dimaksud dengan 'Social Listening' dalam manajemen media sosial?",
        opts: [
          "Memantau sebutan, tren, dan feedback terkait brand di internet",
          "Mendengarkan rekaman audio obrolan telepon pelanggan",
          "Menghitung jumlah pengikut baru di akun media sosial",
          "Mengunggah konten podcast audio ke platform streaming"
        ]
      },
      {
        q: "Mengapa penggunaan hashtag (#) penting pada postingan media sosial tertentu?",
        opts: [
          "Membantu mengkategorikan konten agar mudah dicari audiens relevan",
          "Menjamin postingan masuk ke daftar trending topic nasional",
          "Mengurangi ukuran kompresi gambar saat diunggah",
          "Sebagai syarat agar akun mendapatkan centang biru (verified)"
        ]
      },
      {
        q: "Kapan waktu terbaik (best posting time) untuk mengunggah konten di media sosial?",
        opts: [
          "Saat audiens target dari brand Anda terbukti paling aktif online",
          "Selalu tepat pada jam 12 malam ketika traffic server sepi",
          "Di pagi hari sebelum jam kantor dimulai untuk semua industri",
          "Setiap 2 jam sekali tanpa jeda untuk menjaga keaktifan akun"
        ]
      },
      {
        q: "Manakah yang merupakan praktik buruk dalam meningkatkan jumlah pengikut (followers)?",
        opts: [
          "Membeli followers palsu melalui layanan bot pihak ketiga",
          "Mengadakan giveaway interaktif berhadiah produk relevan",
          "Berinteraksi secara konsisten di kolom komentar postingan audiens",
          "Membuat konten edukasi gratis secara konsisten setiap minggu"
        ]
      },
      {
        q: "Apa tujuan dari pembuatan 'Editorial Calendar' dalam media sosial?",
        opts: [
          "Merencanakan, menjadwalkan, dan mengatur konsistensi konten yang akan dirilis",
          "Menghitung total pengeluaran gaji bulanan admin sosial media",
          "Mengirim pesan otomatis ke ribuan pengikut dalam satu klik",
          "Menganalisis keamanan enkripsi data akun dari serangan peretas"
        ]
      }
    ]
  },
  {
    title: "4. Search Engine Optimization (SEO)",
    desc: "Teknik optimasi website agar tampil di halaman pertama Google secara organik.",
    questions: [
      {
        q: "Apa fokus utama dari aktivitas On-Page SEO?",
        opts: [
          "Mengoptimalkan elemen internal website seperti konten, meta tags, dan heading",
          "Mencari backlink eksternal dari website universitas atau pemerintahan",
          "Mengiklankan website melalui jaringan Google Display Network",
          "Memperbaiki performa kecepatan server hosting fisik milik penyedia luar"
        ]
      },
      {
        q: "Dalam SEO, apa yang dimaksud dengan kata kunci 'Long-Tail Keyword'?",
        opts: [
          "Frasa kata kunci spesifik (3 kata atau lebih) dengan volume pencarian lebih rendah namun konversi tinggi",
          "Kata kunci yang memiliki panjang karakter lebih dari 100 huruf",
          "Kata kunci yang hanya diletakkan di bagian paling bawah halaman website",
          "Kata kunci musiman yang hanya populer selama turnamen olahraga berlangsung"
        ]
      },
      {
        q: "Apa fungsi dari tag 'Alt Text' pada gambar dalam sebuah halaman website?",
        opts: [
          "Membantu mesin pencari (Google bot) memahami isi atau konteks dari gambar tersebut",
          "Membuat gambar otomatis berputar 180 derajat ketika kursor diarahkan",
          "Memotong ukuran resolusi file gambar secara otomatis agar cepat dimuat",
          "Mencegah pihak lain mengunduh atau menyalin gambar dari website"
        ]
      },
      {
        q: "Apa yang dimaksud dengan 'Backlink' dalam dunia SEO?",
        opts: [
          "Tautan dari website eksternal yang mengarah ke halaman website Anda",
          "Tombol kembali (back) pada browser internet saat mengunjungi website",
          "Cadangan data (backup link) jika server website utama mengalami kendala",
          "Tautan yang menghubungkan menu beranda ke halaman profil di dalam situs"
        ]
      },
      {
        q: "Apa indikator utama dari metrik 'Bounce Rate' di Google Analytics?",
        opts: [
          "Persentase pengunjung yang langsung keluar setelah hanya melihat satu halaman saja",
          "Jumlah klik pada tombol navigasi utama di bagian atas website",
          "Kecepatan waktu pemuatan gambar utama dalam satuan milidetik",
          "Persentase transaksi sukses yang dibatalkan oleh pembeli"
        ]
      },
      {
        q: "Bagian manakah dari struktur artikel berikut yang paling direkomendasikan untuk menaruh kata kunci utama?",
        opts: [
          "Judul (H1), paragraf pertama, sub-heading (H2), dan Meta Description",
          "Hanya di bagian penutup artikel agar tidak merusak keindahan teks",
          "Di dalam file CSS layout agar tidak terlihat oleh pembaca manusia",
          "Diulangi setiap 3 kata sekali di sepanjang artikel tanpa peduli tata bahasa"
        ]
      },
      {
        q: "Apa fungsi dari file 'sitemap.xml' bagi optimasi website?",
        opts: [
          "Memberikan peta daftar halaman situs kepada robot Google agar mudah diindeks",
          "Mengamankan database website dari serangan injeksi SQL berbahaya",
          "Mempercantik tampilan font tulisan pada hasil penelusuran search engine",
          "Menyediakan navigasi peta GPS lokasi kantor fisik perusahaan"
        ]
      },
      {
        q: "Apa kepanjangan dari SERP dalam dunia optimasi mesin pencari?",
        opts: [
          "Search Engine Result Page (Halaman hasil pencarian)",
          "Secure Encryption Routing Protocol (Protokol keamanan web)",
          "System Evaluation and Research Program (Program riset sistem)",
          "Search Engine Relevance Percentage (Persentase relevansi)"
        ]
      },
      {
        q: "Metrik 'Domain Authority' (DA) menggambarkan tentang...",
        opts: [
          "Prediksi seberapa baik reputasi dan peluang ranking website di hasil pencarian",
          "Harga sewa tahunan nama domain website di registrasi penyedia",
          "Jumlah total admin yang memiliki hak akses penuh ke dashboard website",
          "Tingkat keamanan sertifikat SSL yang terpasang pada nama domain"
        ]
      },
      {
        q: "Praktik ilegal memanipulasi ranking pencarian dengan menumpuk kata kunci secara berlebihan disebut...",
        opts: [
          "Keyword Stuffing (Black-Hat SEO)",
          "Keyword Research (White-Hat SEO)",
          "Link Building (Off-Page SEO)",
          "Internal Linking (On-Page SEO)"
        ]
      }
    ]
  },
  {
    title: "5. Content Marketing & Copywriting",
    desc: "Strategi membuat konten yang menarik dan teknik penulisan persuasif (copywriting).",
    questions: [
      {
        q: "Formula copywriting klasik 'AIDA' merupakan singkatan dari...",
        opts: [
          "Attention, Interest, Desire, Action",
          "Awareness, Integration, Design, Assessment",
          "Analytics, Innovation, Development, Application",
          "Attraction, Information, Decision, Advertisement"
        ]
      },
      {
        q: "Apa perbedaan mendasar antara copywriting dan content writing?",
        opts: [
          "Copywriting berfokus mendorong tindakan instan (konversi), content writing berfokus mengedukasi/menghibur",
          "Copywriting hanya digunakan di koran, sedangkan content writing hanya di website",
          "Copywriting tidak memerlukan riset audiens sama sekali dibanding content writing",
          "Content writing selalu berbayar, sedangkan copywriting selalu dikerjakan gratis"
        ]
      },
      {
        q: "Apa yang dimaksud dengan 'Headline' dalam sebuah materi promosi?",
        opts: [
          "Judul utama yang dirancang khusus untuk menarik perhatian pembaca secara instan",
          "Teks berukuran kecil di bagian paling bawah brosur yang berisi nomor kontak",
          "Gambar ilustrasi latar belakang dari landing page iklan berbayar",
          "Daftar menu navigasi utama di bagian atas website resmi"
        ]
      },
      {
        q: "Dalam content marketing, apa karakteristik utama dari 'Evergreen Content'?",
        opts: [
          "Konten yang topiknya tetap relevan dan dicari audiens dalam jangka panjang",
          "Konten yang khusus membahas kelestarian lingkungan dan alam hijau",
          "Postingan media sosial yang hanya bisa diunggah pada saat musim semi",
          "Konten yang dibuat secara instan tanpa melalui proses perencanaan"
        ]
      },
      {
        q: "Apa definisi dari 'Pain Point' dalam penulisan konten dan copywriting?",
        opts: [
          "Masalah, kendala, atau frustrasi spesifik yang dialami calon pelanggan",
          "Ukuran batas maksimal jumlah kata dalam satu paragraf artikel",
          "Kritik pedas yang diberikan oleh kompetitor terhadap brand kita",
          "Kesalahan ejaan (typo) yang terjadi di dalam artikel pemasaran"
        ]
      },
      {
        q: "Apa yang dimaksud dengan 'Lead Magnet' dalam strategi content marketing?",
        opts: [
          "Penawaran konten bernilai tinggi secara gratis sebagai penukar informasi kontak prospek",
          "Alat berupa magnet fisik yang digunakan untuk menarik perhatian pengunjung pameran",
          "Metode memblokir konten website agar tidak bisa disalin oleh kompetitor",
          "Sistem pembayaran otomatis menggunakan mata uang kripto di website"
        ]
      },
      {
        q: "Mengapa teknik 'Storytelling' sangat efektif dalam copywriting?",
        opts: [
          "Mampu membangun ikatan emosional dan membuat pesan brand lebih mudah diingat",
          "Menghemat waktu penulisan karena tidak memerlukan tata bahasa yang baik",
          "Membuat artikel otomatis menduduki peringkat pertama di pencarian Google",
          "Menghilangkan kewajiban menyertakan Call to Action (CTA) di akhir promosi"
        ]
      },
      {
        q: "Mana contoh kalimat yang merepresentasikan Call to Action (CTA) yang baik dan jelas?",
        opts: [
          "'Beli Sekarang dan Dapatkan Diskon 50% Hanya Hari Ini!'",
          "'Kami adalah perusahaan yang berdiri sejak tahun 1998 di Jakarta.'",
          "'Ada banyak jenis produk kecantikan yang dijual di pasar saat ini.'",
          "'Mungkin Anda tertarik untuk membaca artikel blog kami yang lain.'"
        ]
      },
      {
        q: "Strategi utama content marketing berpusat pada pembuatan konten yang bersifat...",
        opts: [
          "Konsisten, bernilai (valuable), relevan, dan edukatif bagi target audiens",
          "Kontroversial, provokatif, dan berfokus menyerang brand kompetitor",
          "Murah, cepat diproduksi, dan tidak memerlukan keaslian data",
          "Sarat dengan iklan produk langsung di setiap kalimatnya"
        ]
      },
      {
        q: "Teknik membandingkan dua versi copywriting (A dan B) untuk mengukur performa disebut...",
        opts: [
          "A/B Testing (Split Testing)",
          "AIDA Evaluation",
          "Keyword Analysis",
          "SWOT Assessment"
        ]
      }
    ]
  },
  {
    title: "6. Paid Ads (Google & Meta Ads)",
    desc: "Cara menjalankan iklan berbayar yang efektif dan mengoptimalkan anggaran iklan.",
    questions: [
      {
        q: "Apa kepanjangan dari istilah CPC dalam dunia periklanan digital?",
        opts: [
          "Cost Per Click (Biaya per satu kali klik iklan)",
          "Campaign Performance Control (Kontrol performa kampanye)",
          "Cost Per Conversion (Biaya per konversi)",
          "Customer Purchase Cost (Biaya pembelian pelanggan)"
        ]
      },
      {
        q: "Apa yang dimaksud dengan strategi 'Retargeting' atau 'Remarketing'?",
        opts: [
          "Menampilkan iklan khusus kepada orang yang sebelumnya sudah berinteraksi dengan website/brand Anda",
          "Mengganti target pasar utama dengan target baru karena target lama dinilai gagal",
          "Mengubah seluruh kata kunci pencarian iklan berbayar di tengah jalan",
          "Mengirimkan brosur promosi cetak langsung ke alamat rumah calon pembeli"
        ]
      },
      {
        q: "Bagaimana cara menghitung metrik ROAS (Return on Ad Spend)?",
        opts: [
          "Pendapatan Kotor dari Iklan / Biaya Pengeluaran Iklan",
          "(Jumlah Klik / Jumlah Impresi) x 100%",
          "Biaya Iklan Keseluruhan / Jumlah Konversi",
          "Laba Bersih Perusahaan / Nilai Investasi Saham Pemasaran"
        ]
      },
      {
        q: "Apa fungsi utama dari pemasangan kode 'Facebook Pixel' (Meta Pixel) pada website?",
        opts: [
          "Melacak aktivitas pengunjung website untuk mengukur dan mengoptimalkan iklan Meta Ads",
          "Meningkatkan kecepatan akses pemuatan halaman website di browser",
          "Menghalau serangan spammer dan robot internet pada formulir kontak",
          "Mengubah tampilan layout website agar ramah tampilan mobile"
        ]
      },
      {
        q: "Dalam Google Ads, metrik 'Quality Score' ditentukan oleh variabel...",
        opts: [
          "Relevansi kata kunci, CTR yang diharapkan, dan kualitas halaman landas (landing page)",
          "Total saldo anggaran deposit iklan yang dimiliki oleh pengiklan",
          "Jumlah kata dalam artikel blog dan reputasi domain authority website",
          "Lokasi geografis kantor fisik pengiklan dengan server Google terdekat"
        ]
      },
      {
        q: "Apa itu 'CPM' (Cost Per Mille) dalam penentuan tarif iklan digital?",
        opts: [
          "Biaya yang dibayarkan pengiklan untuk setiap 1.000 kali penayangan (impresi) iklan",
          "Biaya tetap bulanan yang dibayarkan kepada agensi pengelola iklan",
          "Biaya rata-rata untuk mendapatkan satu pelanggan setia baru",
          "Komisi persentase untuk influencer dari setiap produk yang terjual"
        ]
      },
      {
        q: "Iklan berbayar berbentuk teks yang muncul di hasil pencarian teratas Google disebut...",
        opts: [
          "Search Ads",
          "Display Ads",
          "Video Ads",
          "Social Ads"
        ]
      },
      {
        q: "Apa kegunaan utama dari melakukan 'A/B Testing' pada elemen materi iklan?",
        opts: [
          "Menemukan kombinasi gambar/teks yang menghasilkan konversi terbaik",
          "Mendapatkan izin tayang iklan dari pemerintah setempat",
          "Menghapus iklan yang melanggar hak cipta brand kompetitor",
          "Membagi anggaran iklan secara merata ke seluruh negara di dunia"
        ]
      },
      {
        q: "Istilah 'Lookalike Audience' pada Meta Ads merujuk pada...",
        opts: [
          "Audiens baru yang memiliki karakteristik serupa dengan audiens kustom yang sudah ada",
          "Daftar pengguna yang memiliki nama profil serupa dengan admin halaman",
          "Kelompok audiens yang diblokir karena dinilai sering melakukan klik palsu",
          "Pengguna yang pernah memberikan komentar negatif di postingan iklan"
        ]
      },
      {
        q: "Apa indikasi bahwa sebuah kampanye iklan berbayar mengalami 'Ad Fatigue'?",
        opts: [
          "Performa iklan menurun karena audiens sudah bosan melihat iklan yang sama berulang kali",
          "Akun iklan ditangguhkan (suspend) oleh Google karena melanggar kebijakan",
          "Server website mengalami crash akibat lonjakan traffic pengunjung iklan",
          "Biaya per klik (CPC) menjadi sangat murah di bawah perkiraan semula"
        ]
      }
    ]
  },
  {
    title: "7. Email Marketing & Automation",
    desc: "Strategi mengumpulkan leads dan merawat hubungan pelanggan melalui email otomatis.",
    questions: [
      {
        q: "Metrik 'Open Rate' dalam email marketing didefinisikan sebagai...",
        opts: [
          "Persentase jumlah email yang dibuka dibandingkan jumlah email yang terkirim sukses",
          "Jumlah penerima yang langsung menghapus email tanpa membacanya terlebih dahulu",
          "Persentase klik pada tombol Call to Action (CTA) di dalam isi email",
          "Rata-rata waktu yang dihabiskan penerima untuk membaca seluruh isi email"
        ]
      },
      {
        q: "Apa yang dimaksud dengan 'Email Automation'?",
        opts: [
          "Sistem pengiriman email otomatis berdasarkan tindakan (trigger) spesifik dari pengguna",
          "Alat pembuat teks email otomatis menggunakan kecerdasan buatan (AI) tanpa editing",
          "Sistem otomatis untuk membalas komplain pelanggan dengan template kaku",
          "Pengiriman email promosi ke jutaan alamat email acak secara massal"
        ]
      },
      {
        q: "Proses 'Double Opt-In' bertujuan untuk...",
        opts: [
          "Memastikan pemilik email mengonfirmasi ulang pendaftaran melalui link verifikasi",
          "Mengirimkan dua email promosi sekaligus kepada satu pelanggan setiap hari",
          "Mendaftarkan pengguna ke dalam dua kategori bisnis yang berbeda sekaligus",
          "Melakukan pengisian formulir pendaftaran sebanyak dua kali untuk validasi"
        ]
      },
      {
        q: "Apa yang dimaksud dengan 'Segmentasi Email List'?",
        opts: [
          "Membagi daftar kontak email menjadi kelompok kecil berdasarkan karakteristik atau perilaku khusus",
          "Menghapus alamat email yang sudah tidak aktif dari database pemasaran",
          "Mengenkripsi isi pesan email agar tidak bisa dibaca oleh penyedia server",
          "Mengelompokkan email masuk berdasarkan tingkat kepentingan komplain pelanggan"
        ]
      },
      {
        q: "Apa tindakan terbaik untuk menurunkan 'Spam Rate' kampanye email Anda?",
        opts: [
          "Mengirim email hanya kepada orang yang telah memberikan izin (opt-in) secara sukarela",
          "Menulis subjek email dengan huruf kapital semua dan banyak tanda seru",
          "Menggunakan trik kata kunci menipu seperti 'Anda Menang Undian 1 Miliar!'",
          "Menyembunyikan tombol unsubscribe di bagian footer email promosi"
        ]
      },
      {
        q: "Apa fungsi utama dari 'Welcome Email'?",
        opts: [
          "Menyambut pelanggan baru secara instan dan membangun impresi awal yang baik",
          "Menawarkan produk termahal perusahaan di hari pertama pendaftaran pelanggan",
          "Meminta konfirmasi detail nomor rekening bank milik pelanggan untuk verifikasi",
          "Menginformasikan jadwal libur hari raya seluruh karyawan perusahaan"
        ]
      },
      {
        q: "Metrik 'Bounce Rate' pada email marketing menunjukkan...",
        opts: [
          "Persentase email yang gagal dikirim dan ditolak oleh server penerima",
          "Persentase penerima email yang langsung melakukan transaksi pembelian",
          "Jumlah orang yang membagikan isi email ke media sosial pribadi mereka",
          "Rata-rata frekuensi penerima membuka kembali email yang sama"
        ]
      },
      {
        q: "Mengapa personalisasi (contoh menyisipkan nama depan penerima) krusial dalam email marketing?",
        opts: [
          "Meningkatkan relevansi, keterikatan emosional, dan tingkat open rate email",
          "Merupakan kewajiban hukum internasional dalam berkirim surat elektronik",
          "Mempercepat waktu pengiriman email dari server lokal ke server global",
          "Menjamin email tersebut terbebas dari pemindaian virus oleh sistem operasi"
        ]
      },
      {
        q: "Metrik 'Unsubscribe Rate' yang sehat berada pada rentang...",
        opts: [
          "Di bawah 0.5% (sangat kecil menunjukkan audiens menyukai konten Anda)",
          "Antara 10% hingga 20% agar daftar kontak cepat bersih dari pengguna pasif",
          "Tepat 50% sebagai indikator keseimbangan antara prospek baru dan lama",
          "Tidak perlu diukur karena membatalkan langganan adalah hak mutlak konsumen"
        ]
      },
      {
        q: "Apa kepanjangan dari CTA yang sering disisipkan di dalam email promosi?",
        opts: [
          "Call to Action",
          "Customer Tracking Analysis",
          "Campaign Trigger Automation",
          "Click to Account"
        ]
      }
    ]
  },
  {
    title: "8. Affiliate & Influencer Marketing",
    desc: "Bekerja sama dengan pihak ketiga untuk memperluas jangkauan promosi produk.",
    questions: [
      {
        q: "Bagaimana cara kerja dasar dari sistem Affiliate Marketing?",
        opts: [
          "Membayar komisi kepada promotor afiliasi untuk setiap penjualan sukses lewat link rujukan unik mereka",
          "Membayar gaji bulanan tetap kepada afiliasi untuk memposting brosur promosi di medsos",
          "Memberikan saham kepemilikan perusahaan kepada pihak ketiga yang beriklan",
          "Memaksa pelanggan lama untuk menjual produk kita ke kerabat terdekat mereka"
        ]
      },
      {
        q: "Berdasarkan jumlah pengikut, tipe influencer dengan jumlah pengikut antara 1.000 - 10.000 disebut...",
        opts: [
          "Nano Influencer",
          "Micro Influencer",
          "Macro Influencer",
          "Mega/Celebrity Influencer"
        ]
      },
      {
        q: "Apa keuntungan utama bekerja sama dengan Micro atau Nano Influencer dibanding Mega Influencer?",
        opts: [
          "Memiliki tingkat interaksi (engagement rate) yang tinggi dan biaya kerja sama lebih terjangkau",
          "Dipastikan memiliki jangkauan (reach) iklan ke seluruh dunia secara instan",
          "Selalu memiliki tim produksi video profesional berskala bioskop pribadi",
          "Tidak membutuhkan kontrak kerja sama hukum tertulis saat kolaborasi"
        ]
      },
      {
        q: "Apa yang dimaksud dengan 'KOL' dalam konteks pemasaran influencer?",
        opts: [
          "Key Opinion Leader (Tokoh ahli yang memiliki pengaruh besar di bidangnya)",
          "Keyword Optimization Link (Optimasi kata kunci tautan luar)",
          "Knowledge Output Logic (Sistem transfer informasi pemasaran)",
          "Key Operator License (Lisensi resmi pengelola agensi periklanan)"
        ]
      },
      {
        q: "Metrik utama untuk mengevaluasi kualitas performa konten seorang influencer adalah...",
        opts: [
          "Engagement Rate (ER) dan kualitas konten yang relevan dengan brand",
          "Jumlah saldo tabungan dan tahun pembuatan akun media sosial",
          "Jumlah total postingan foto selfie yang diunggah di profil mereka",
          "Merek smartphone yang mereka gunakan untuk merekam konten video"
        ]
      },
      {
        q: "Mengapa pernyataan 'Disclosure' (keterbukaan sponsor/iklan) penting dalam postingan influencer?",
        opts: [
          "Membangun transparansi dan mematuhi etika hukum perlindungan konsumen",
          "Agar postingan tersebut otomatis disembunyikan dari algoritma pencarian",
          "Sebagai alat untuk menuntut influencer jika target penjualan tidak tercapai",
          "Merupakan syarat agar influencer mendapatkan komisi tambahan dari platform"
        ]
      },
      {
        q: "Apa fungsi dari kode pelacak unik (Affiliate Link) pada program afiliasi?",
        opts: [
          "Mencatat data transaksi pembelian secara otomatis untuk dikaitkan dengan akun afiliasi tertentu",
          "Memblokir pembeli yang terdeteksi memesan barang palsu dari kompetitor",
          "Mempercepat proses pengemasan barang di dalam gudang logistik",
          "Membatasi jumlah transaksi yang bisa dilakukan pembeli dalam satu hari"
        ]
      },
      {
        q: "Tipe kerja sama jangka panjang di mana seorang figur publik secara konsisten mempromosikan satu brand disebut...",
        opts: [
          "Brand Ambassador",
          "Product Endorsement",
          "Affiliate Member",
          "Paid Collaboration"
        ]
      },
      {
        q: "Dokumen profil, kumpulan portofolio kerja sama, dan rincian tarif jasa seorang influencer disebut...",
        opts: [
          "Media Kit",
          "Resume Pekerjaan",
          "Business Plan",
          "Editorial Calendar"
        ]
      },
      {
        q: "Apa risiko utama bekerja sama dengan influencer yang memiliki pengikut palsu (fake followers/bot)?",
        opts: [
          "Iklan tidak akan menjangkau audiens nyata dan ROI menjadi sangat rendah",
          "Akun media sosial brand Anda akan otomatis diblokir oleh platform",
          "Biaya pajak iklan perusahaan akan mengalami kenaikan secara mendadak",
          "Produk yang dikirimkan ke influencer akan mengalami kerusakan di jalan"
        ]
      }
    ]
  },
  {
    title: "9. Web Analytics & Tracking",
    desc: "Membaca data performa marketing menggunakan Google Analytics dan Pixel.",
    questions: [
      {
        q: "Apa fungsi utama dari tools Google Analytics dalam dunia bisnis digital?",
        opts: [
          "Menganalisis, melacak, dan melaporkan data lalu lintas (traffic) pengunjung website",
          "Membuat desain layout website secara otomatis berbasis AI tanpa coding",
          "Melakukan optimasi kecepatan bandwidth server secara berkala",
          "Mengamankan kredensial password admin website dari serangan hacker"
        ]
      },
      {
        q: "Metrik 'Unique Visitors' menggambarkan...",
        opts: [
          "Jumlah individu unik yang mengunjungi website Anda dalam periode waktu tertentu",
          "Total klik yang dilakukan pada satu elemen gambar di dalam halaman web",
          "Pengunjung yang membuka website menggunakan perangkat sistem operasi langka",
          "Pengunjung yang melakukan transaksi dengan metode pembayaran kartu kredit"
        ]
      },
      {
        q: "Saluran traffic 'Organic Search' merujuk pada pengunjung website yang berasal dari...",
        opts: [
          "Hasil pencarian tidak berbayar di mesin pencari seperti Google",
          "Iklan banner yang dipasang di berbagai portal berita populer",
          "Mengetik langsung nama domain website secara lengkap di address bar browser",
          "Tautan rekomendasi yang dikirimkan melalui aplikasi email pemasaran"
        ]
      },
      {
        q: "Apa kegunaan utama dari menambahkan parameter 'UTM' pada tautan URL kampanye Anda?",
        opts: [
          "Melacak asal sumber, media, dan nama kampanye secara detail di dashboard analitik",
          "Mengubah tampilan tautan URL yang panjang agar menjadi lebih pendek dan estetis",
          "Meningkatkan kecepatan respon server ketika tautan tersebut diklik pengguna",
          "Memasang proteksi enkripsi data agar tautan aman dari penyadapan"
        ]
      },
      {
        q: "Visualisasi grafis yang menunjukkan area mana saja dari halaman web yang paling sering diklik atau dilihat disebut...",
        opts: [
          "Heatmap",
          "Mindmap",
          "Sitemap",
          "Wireframe"
        ]
      },
      {
        q: "Metrik 'Session Duration' mengukur tentang...",
        opts: [
          "Rata-rata durasi waktu yang dihabiskan pengunjung selama satu kali kunjungan di website",
          "Selisih waktu antara pendaftaran akun hingga keputusan pembelian pertama",
          "Batas waktu kedaluwarsa login admin di dashboard pengelolaan website",
          "Durasi pemeliharaan rutin (maintenance downtime) server web bulanan"
        ]
      },
      {
        q: "Penyebab utama nilai 'Bounce Rate' website Anda tergolong sangat tinggi adalah...",
        opts: [
          "Konten landing page tidak relevan dengan iklan atau waktu loading web sangat lambat",
          "Website memiliki terlalu banyak pilihan metode pembayaran digital",
          "Tulisan konten artikel terlalu mendalam dan penuh riset data akurat",
          "Desain tata letak website terlalu modern dan dinamis menggunakan animasi"
        ]
      },
      {
        q: "Di Google Analytics, apa perbedaan antara 'Dimension' dan 'Metric'?",
        opts: [
          "Dimension adalah atribut data kualitatif (kota, browser), sedangkan Metric adalah nilai kuantitatif (angka/hitungan)",
          "Dimension adalah ukuran resolusi layar pengunjung, sedangkan Metric adalah sistem metrik pengukuran berat",
          "Dimension mengukur jumlah admin website, sedangkan Metric mengukur kepuasan pelanggan",
          "Tidak ada perbedaan, kedua istilah tersebut merujuk pada satu hal yang sama di analytics"
        ]
      },
      {
        q: "Apa itu 'Conversion Funnel' dalam analisis perilaku web?",
        opts: [
          "Representasi visual langkah-langkah yang dilalui pengunjung hingga menyelesaikan tujuan konversi",
          "Sistem penyaringan email otomatis untuk menyortir kontak prospek pasif",
          "Alat fisik yang dipasang di server untuk membagi beban traffic kunjungan",
          "Metode untuk memblokir alamat IP pengunjung yang mencurigakan"
        ]
      },
      {
        q: "Mengapa data histori analitik web penting untuk dilaporkan secara berkala?",
        opts: [
          "Membantu mengambil keputusan strategis berbasis data (data-driven decisions) untuk optimasi ROI",
          "Sebagai pembuktian formalitas jam kerja divisi IT ke jajaran direktur",
          "Agar kapasitas memori penyimpanan database hosting cepat dikosongkan kembali",
          "Memenuhi syarat wajib kelulusan audit pajak penjualan tahunan perusahaan"
        ]
      }
    ]
  },
  {
    title: "10. Menyusun Strategi Digital Terpadu",
    desc: "Menggabungkan semua elemen marketing menjadi satu strategi kampanye yang utuh.",
    questions: [
      {
        q: "Apa yang dimaksud dengan pendekatan 'Omnichannel' dalam strategi pemasaran?",
        opts: [
          "Integrasi yang mulus antara seluruh saluran komunikasi digital dan fisik untuk pengalaman pelanggan yang konsisten",
          "Fokus promosi produk hanya menggunakan satu saluran digital tunggal yang paling murah biaya operasinya",
          "Strategi beriklan secara membabi buta di semua stasiun televisi nasional secara serentak",
          "Menghubungi pelanggan di waktu malam hari secara terus-menerus di berbagai media sosial"
        ]
      },
      {
        q: "Empat pilar utama dalam konsep Pemasaran Klasik (4P) adalah...",
        opts: [
          "Product, Price, Place, Promotion",
          "Plan, Process, Performance, Profit",
          "People, Positioning, Platform, Publicity",
          "Purity, Partnership, Penetration, Power"
        ]
      },
      {
        q: "Bagaimana cara menentukan alokasi anggaran (budget allocation) yang ideal untuk strategi digital marketing terpadu?",
        opts: [
          "Menganalisis data performa historis (ROI/ROAS) tiap saluran dan memprioritaskan yang berefisiensi tinggi",
          "Membagi rata anggaran ke semua saluran promosi tanpa memedulikan hasil performa transaksi",
          "Mengalokasikan 100% anggaran hanya pada saluran terbaru yang sedang populer di kalangan remaja",
          "Menyerahkan seluruh keputusan anggaran kepada agensi luar tanpa laporan rincian pengeluaran"
        ]
      },
      {
        q: "Tujuan utama dari strategi 'Customer Retention' adalah...",
        opts: [
          "Mempertahankan pelanggan yang sudah ada agar melakukan pembelian berulang (loyalitas)",
          "Mencegah pelanggan baru melihat daftar harga produk yang dijual kompetitor",
          "Memaksa pelanggan untuk memberikan ulasan bintang lima di Google Maps",
          "Menghapus database data diri pelanggan yang dinilai pasif berbelanja"
        ]
      },
      {
        q: "Penyelarasan pesan promosi dan branding agar konsisten di semua saluran media disebut...",
        opts: [
          "Integrated Marketing Communication (IMC)",
          "Customer Relationship Management (CRM)",
          "Search Engine Marketing (SEM)",
          "Search Engine Optimization (SEO)"
        ]
      },
      {
        q: "Apa langkah paling awal yang wajib ditentukan sebelum meluncurkan kampanye strategi digital marketing terpadu?",
        opts: [
          "Menetapkan Campaign Objective (tujuan kampanye) yang spesifik dan terukur (SMART)",
          "Membuat desain brosur visual beresolusi ultra-HD di aplikasi pengedit gambar",
          "Menyewa influencer terkenal dengan tarif termahal untuk memposting produk",
          "Menandatangani kontrak kerja sama sewa server hosting baru dengan kapasitas terbesar"
        ]
      },
      {
        q: "Strategi menawarkan produk tambahan yang bernilai lebih tinggi atau upgrade dari produk yang dipilih pelanggan disebut...",
        opts: [
          "Up-selling",
          "Cross-selling",
          "Down-selling",
          "Direct-selling"
        ]
      },
      {
        q: "Apa peran dari CRM (Customer Relationship Management) dalam strategi terpadu?",
        opts: [
          "Mengelola interaksi, data sejarah, dan menjaga hubungan baik dengan pelanggan sepanjang siklus hidup mereka",
          "Mengoptimalkan performa halaman website agar menduduki peringkat teratas mesin pencari secara organik",
          "Mencatat data keluar masuk barang fisik di dalam gudang inventaris perusahaan secara berkala",
          "Mengenkripsi lalu lintas koneksi internet jaringan internal kantor agar terhindar dari peretasan"
        ]
      },
      {
        q: "Mengapa analisis kompetitor tetap diperlukan ketika kita menyusun strategi terpadu sendiri?",
        opts: [
          "Mengidentifikasi keunikan brand (USP) kita sendiri agar menonjol dibanding pesaing di pasar",
          "Mencari celah hukum untuk menggugat kompetitor atas klaim keunggulan produk mereka",
          "Meniru persis seluruh isi copywriting landing page promosi milik kompetitor",
          "Menurunkan harga jual produk kita secara drastis hingga di bawah biaya produksi modal"
        ]
      },
      {
        q: "Indikator utama keberhasilan kampanye digital terpadu dinilai berdasarkan...",
        opts: [
          "Pencapaian KPI utama yang selaras dengan tujuan bisnis akhir (seperti peningkatan penjualan/profit)",
          "Jumlah total pengikut baru di akun media sosial gabungan dalam periode satu bulan",
          "Jumlah pujian yang diterima tim kreatif dari rekan kerja di industri sejenis",
          "Besarnya total anggaran belanja yang berhasil dihabiskan divisi pemasaran sebelum akhir tahun"
        ]
      }
    ]
  }
];

let sql = `DO $$
DECLARE
    course_record RECORD;
    m_id INT;
    q_id INT;
BEGIN
    -- Pilih course pertama yang ada, atau buat baru jika kosong
    SELECT * INTO course_record FROM courses ORDER BY id LIMIT 1;
    
    IF NOT FOUND THEN
        INSERT INTO courses (title, price) VALUES ('Digital Marketing Bootcamp Profesional', 750000) RETURNING * INTO course_record;
    END IF;

`;

let mIndex = 1;
for (const mat of materialsData) {
  const escapedTitle = mat.title.replace(/'/g, "''");
  const escapedDesc = mat.desc.replace(/'/g, "''");
  const duration = Math.floor(Math.random() * 15) + 15; // 15 to 30 minutes
  
  sql += `    -- MATERI ${mIndex}: ${escapedTitle}\n`;
  sql += `    INSERT INTO materials (title, description, video_url, duration_minutes, order_index, course_id)\n`;
  sql += `    VALUES ('${escapedTitle}', '${escapedDesc}', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', ${duration}, ${mIndex}, course_record.id)\n`;
  sql += `    RETURNING id INTO m_id;\n\n`;

  let qIndex = 1;
  for (const q of mat.questions) {
    const escapedQuestion = q.q.replace(/'/g, "''");
    sql += `        -- Soal ${qIndex} untuk Materi ${mIndex}\n`;
    sql += `        INSERT INTO questions (text, material_id) VALUES ('${escapedQuestion}', m_id) RETURNING id INTO q_id;\n`;
    
    sql += `        INSERT INTO options (question_id, text, is_correct) VALUES\n`;
    
    // The first option in materialsData array is the correct one (is_correct = true)
    // The others are incorrect (is_correct = false)
    const opt0 = q.opts[0].replace(/'/g, "''");
    const opt1 = q.opts[1].replace(/'/g, "''");
    const opt2 = q.opts[2].replace(/'/g, "''");
    const opt3 = q.opts[3].replace(/'/g, "''");
    
    sql += `        (q_id, '${opt0}', true),\n`;
    sql += `        (q_id, '${opt1}', false),\n`;
    sql += `        (q_id, '${opt2}', false),\n`;
    sql += `        (q_id, '${opt3}', false);\n\n`;
    qIndex++;
  }
  mIndex++;
}

sql += `END $$;\n`;

fs.writeFileSync('seed_dummy_data.sql', sql);
console.log('SQL generated successfully.');
