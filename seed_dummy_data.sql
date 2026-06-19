DO $$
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

    -- MATERI 1: 1. Pengantar Digital Marketing
    INSERT INTO materials (title, description, video_url, duration_minutes, order_index, course_id)
    VALUES ('1. Pengantar Digital Marketing', 'Memahami konsep dasar, manfaat, dan evolusi pemasaran digital di era modern.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 25, 1, course_record.id)
    RETURNING id INTO m_id;

        -- Soal 1 untuk Materi 1
        INSERT INTO questions (text, material_id) VALUES ('Apa kepanjangan dari ROI dalam konteks bisnis dan pemasaran?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Return on Investment (Tingkat pengembalian investasi)', true),
        (q_id, 'Rate of Interest (Suku bunga pinjaman pemasaran)', false),
        (q_id, 'Return on Influence (Dampak pengaruh media sosial)', false),
        (q_id, 'Risk of Inactivity (Kerugian akibat tidak beriklan)', false);

        -- Soal 2 untuk Materi 1
        INSERT INTO questions (text, material_id) VALUES ('Apa perbedaan paling mendasar antara pemasaran digital dan pemasaran tradisional?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Kemampuan mengukur efektivitas kampanye secara real-time dan akurat', true),
        (q_id, 'Biaya pemasaran digital selalu lebih mahal daripada media cetak', false),
        (q_id, 'Pemasaran digital tidak memerlukan strategi atau riset audiens', false),
        (q_id, 'Pemasaran tradisional hanya bisa dilakukan di wilayah pedesaan saja', false);

        -- Soal 3 untuk Materi 1
        INSERT INTO questions (text, material_id) VALUES ('Tahapan pertama dalam proses corong pemasaran (Marketing Funnel) adalah...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Awareness (Kesadaran merek)', true),
        (q_id, 'Consideration (Pertimbangan pembelian)', false),
        (q_id, 'Conversion (Keputusan transaksi)', false),
        (q_id, 'Retention (Kesetiaan pelanggan)', false);

        -- Soal 4 untuk Materi 1
        INSERT INTO questions (text, material_id) VALUES ('Metrik mana yang mengukur persentase orang yang mengklik iklan dari total yang melihat?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Click-Through Rate (CTR)', true),
        (q_id, 'Cost Per Click (CPC)', false),
        (q_id, 'Cost Per Mille (CPM)', false),
        (q_id, 'Conversion Rate (CR)', false);

        -- Soal 5 untuk Materi 1
        INSERT INTO questions (text, material_id) VALUES ('Manakah saluran pemasaran berikut yang masuk dalam kategori ''Owned Media''?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Website resmi perusahaan', true),
        (q_id, 'Iklan berbayar di Google Search', false),
        (q_id, 'Ulasan produk oleh blogger independen', false),
        (q_id, 'Postingan influencer tentang brand', false);

        -- Soal 6 untuk Materi 1
        INSERT INTO questions (text, material_id) VALUES ('Apa yang dimaksud dengan Inbound Marketing?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Menarik pelanggan secara organik melalui konten edukatif dan bernilai', true),
        (q_id, 'Membeli daftar email pihak ketiga untuk mengirimkan pesan promosi', false),
        (q_id, 'Melakukan panggilan telepon langsung ke calon konsumen baru', false),
        (q_id, 'Memasang papan reklame (billboard) di jalan-jalan protokol', false);

        -- Soal 7 untuk Materi 1
        INSERT INTO questions (text, material_id) VALUES ('Apa peran utama dari Call to Action (CTA) dalam kampanye pemasaran?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Mengarahkan audiens untuk mengambil tindakan tertentu', true),
        (q_id, 'Mengurangi biaya pengeluaran iklan harian', false),
        (q_id, 'Membuat desain landing page terlihat berwarna', false),
        (q_id, 'Mempercepat proses load data di database', false);

        -- Soal 8 untuk Materi 1
        INSERT INTO questions (text, material_id) VALUES ('Bagaimana cara menghitung Conversion Rate pada sebuah website?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, '(Jumlah transaksi / Jumlah total pengunjung) x 100%', true),
        (q_id, '(Jumlah klik iklan / Jumlah impresi iklan) x 100%', false),
        (q_id, '(Pendapatan kotor - Pengeluaran iklan) x 100%', false),
        (q_id, '(Jumlah pengunjung baru / Jumlah pengunjung lama) x 100%', false);

        -- Soal 9 untuk Materi 1
        INSERT INTO questions (text, material_id) VALUES ('Keuntungan utama dari ''Earned Media'' (ulasan pelanggan, rekomendasi) adalah...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Memiliki tingkat kepercayaan (trust) yang sangat tinggi di mata konsumen', true),
        (q_id, 'Dapat dikontrol secara penuh isi pesannya oleh pemilik brand', false),
        (q_id, 'Memerlukan biaya anggaran iklan yang besar untuk menjalankannya', false),
        (q_id, 'Dapat langsung menjamin peningkatan penjualan hingga 500%', false);

        -- Soal 10 untuk Materi 1
        INSERT INTO questions (text, material_id) VALUES ('Apa kepanjangan dari KPI yang sering digunakan untuk mengukur kinerja kampanye?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Key Performance Indicator', true),
        (q_id, 'Key Product Integration', false),
        (q_id, 'Knowledge Process Index', false),
        (q_id, 'Key Promotion Initiative', false);

    -- MATERI 2: 2. Riset Pasar & Analisis Audiens
    INSERT INTO materials (title, description, video_url, duration_minutes, order_index, course_id)
    VALUES ('2. Riset Pasar & Analisis Audiens', 'Cara menentukan target pasar, membuat buyer persona, dan menganalisis kompetitor.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 16, 2, course_record.id)
    RETURNING id INTO m_id;

        -- Soal 1 untuk Materi 2
        INSERT INTO questions (text, material_id) VALUES ('Apa yang dimaksud dengan ''Buyer Persona''?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Representasi semi-fiktif pelanggan ideal berdasarkan data nyata riset pasar', true),
        (q_id, 'Daftar nama kompetitor terdekat yang menjual produk serupa', false),
        (q_id, 'Semua orang yang kebetulan lewat di depan toko fisik perusahaan', false),
        (q_id, 'Sistem otomatisasi untuk melacak pengiriman produk ke konsumen', false);

        -- Soal 2 untuk Materi 2
        INSERT INTO questions (text, material_id) VALUES ('Analisis SWOT terdiri dari empat aspek utama, yaitu...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Strengths, Weaknesses, Opportunities, Threats', true),
        (q_id, 'Strategies, Warnings, Objectives, Timeline', false),
        (q_id, 'Sales, Website, Optimization, Tracking', false),
        (q_id, 'Segmenting, Weaknesses, Operations, Target', false);

        -- Soal 3 untuk Materi 2
        INSERT INTO questions (text, material_id) VALUES ('Contoh dari riset pasar primer (primary research) adalah...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Melakukan wawancara langsung dan menyebarkan kuesioner ke calon pembeli', true),
        (q_id, 'Membaca artikel industri yang diterbitkan di portal berita ekonomi', false),
        (q_id, 'Mengunduh laporan tren pasar tahunan yang dirilis oleh agensi riset', false),
        (q_id, 'Menganalisis data laporan keuangan kompetitor yang ada di internet', false);

        -- Soal 4 untuk Materi 2
        INSERT INTO questions (text, material_id) VALUES ('Segmentasi audiens berdasarkan usia, jenis kelamin, dan tingkat pendapatan disebut...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Demografis', true),
        (q_id, 'Psikografis', false),
        (q_id, 'Geografis', false),
        (q_id, 'Perilaku (Behavioral)', false);

        -- Soal 5 untuk Materi 2
        INSERT INTO questions (text, material_id) VALUES ('Apa tujuan utama melakukan riset kompetitor (competitor analysis)?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Mengidentifikasi celah pasar, keunggulan, serta kelemahan pesaing', true),
        (q_id, 'Meniru secara persis seluruh taktik dan menyalin logo mereka', false),
        (q_id, 'Memaksa kompetitor untuk menutup bisnis mereka secepatnya', false),
        (q_id, 'Membeli saham mayoritas kompetitor agar tidak bersaing lagi', false);

        -- Soal 6 untuk Materi 2
        INSERT INTO questions (text, material_id) VALUES ('Segmentasi psikografis berfokus pada analisis variabel...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Nilai hidup, minat, gaya hidup, kepribadian, dan opini', true),
        (q_id, 'Lokasi tempat tinggal, kode pos, dan iklim wilayah', false),
        (q_id, 'Frekuensi penggunaan produk dan loyalitas terhadap brand', false),
        (q_id, 'Rentang usia, pekerjaan, status pernikahan, dan tingkat edukasi', false);

        -- Soal 7 untuk Materi 2
        INSERT INTO questions (text, material_id) VALUES ('Alat gratis dari Google untuk menganalisis popularitas kata kunci pencarian dari waktu ke waktu adalah...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Google Trends', true),
        (q_id, 'Google Maps', false),
        (q_id, 'Google Drive', false),
        (q_id, 'Google Fonts', false);

        -- Soal 8 untuk Materi 2
        INSERT INTO questions (text, material_id) VALUES ('Apa karakteristik utama dari metode riset kualitatif?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Menggali alasan mendalam, opini, dan motivasi melalui wawancara/FGD', true),
        (q_id, 'Menghitung data statistik deskriptif dari ribuan sampel responden', false),
        (q_id, 'Menghitung grafik pengembalian laba investasi secara matematika', false),
        (q_id, 'Menguji performa server hosting menggunakan bahasa pemrograman', false);

        -- Soal 9 untuk Materi 2
        INSERT INTO questions (text, material_id) VALUES ('Apa arti dari metrik TAM (Total Addressable Market) dalam riset pasar?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Total peluang permintaan pasar secara keseluruhan untuk suatu produk', true),
        (q_id, 'Jumlah konsumen yang dipastikan membeli produk dalam 1 hari', false),
        (q_id, 'Biaya maksimal untuk memproduksi produk di pabrik', false),
        (q_id, 'Persentase pangsa pasar yang berhasil direbut dari kompetitor utama', false);

        -- Soal 10 untuk Materi 2
        INSERT INTO questions (text, material_id) VALUES ('Mengapa riset pasar harus dilakukan sebelum meluncurkan produk baru?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Meminimalkan risiko kegagalan produk dengan memvalidasi kebutuhan konsumen', true),
        (q_id, 'Hanya agar proses peluncuran produk terkesan lebih keren', false),
        (q_id, 'Karena diwajibkan oleh asosiasi pengusaha internasional', false),
        (q_id, 'Menghabiskan dana riset dan pengembangan sebelum akhir tahun fiskal', false);

    -- MATERI 3: 3. Social Media Marketing
    INSERT INTO materials (title, description, video_url, duration_minutes, order_index, course_id)
    VALUES ('3. Social Media Marketing', 'Membangun brand awareness dan engagement melalui Instagram, TikTok, dan LinkedIn.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 17, 3, course_record.id)
    RETURNING id INTO m_id;

        -- Soal 1 untuk Materi 3
        INSERT INTO questions (text, material_id) VALUES ('Bagaimana cara menghitung Engagement Rate (ER) secara umum di media sosial?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, '(Total Interaksi / Total Followers) x 100%', true),
        (q_id, '(Total Klik / Total Tayangan Iklan) x 100%', false),
        (q_id, '(Total Pengikut Baru - Total Pengikut Lama) / Hari', false),
        (q_id, '(Total Penjualan / Biaya Iklan Sosial Media) x 100%', false);

        -- Soal 2 untuk Materi 3
        INSERT INTO questions (text, material_id) VALUES ('Dalam social media marketing, apa yang dimaksud dengan UGC?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'User Generated Content (Konten yang dibuat oleh audiens/pengguna)', true),
        (q_id, 'User Group Customization (Segmentasi grup pengguna media sosial)', false),
        (q_id, 'Universal Graphical Capture (Format video standar media sosial)', false),
        (q_id, 'Utility Growth Control (Sistem optimasi postingan organik)', false);

        -- Soal 3 untuk Materi 3
        INSERT INTO questions (text, material_id) VALUES ('Platform media sosial mana yang paling relevan untuk strategi B2B (Business-to-Business) marketing?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'LinkedIn', true),
        (q_id, 'TikTok', false),
        (q_id, 'Instagram', false),
        (q_id, 'Pinterest', false);

        -- Soal 4 untuk Materi 3
        INSERT INTO questions (text, material_id) VALUES ('Apa fungsi utama dari fitur algoritma media sosial di feed pengguna?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Menampilkan konten yang dinilai paling relevan dengan minat pengguna', true),
        (q_id, 'Mengurutkan postingan secara kronologis berdasarkan waktu upload saja', false),
        (q_id, 'Menghapus secara otomatis postingan yang tidak mendapatkan like', false),
        (q_id, 'Menampilkan iklan berbayar secara acak tanpa segmentasi audiens', false);

        -- Soal 5 untuk Materi 3
        INSERT INTO questions (text, material_id) VALUES ('Jenis konten apa yang paling mendominasi jangkauan (reach) organik di TikTok dan Instagram Reels?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Video pendek vertikal dengan musik tren', true),
        (q_id, 'Foto produk statis resolusi tinggi', false),
        (q_id, 'Artikel blog panjang berbentuk link eksternal', false),
        (q_id, 'Gambar infografis berbasis teks padat', false);

        -- Soal 6 untuk Materi 3
        INSERT INTO questions (text, material_id) VALUES ('Apa yang dimaksud dengan ''Social Listening'' dalam manajemen media sosial?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Memantau sebutan, tren, dan feedback terkait brand di internet', true),
        (q_id, 'Mendengarkan rekaman audio obrolan telepon pelanggan', false),
        (q_id, 'Menghitung jumlah pengikut baru di akun media sosial', false),
        (q_id, 'Mengunggah konten podcast audio ke platform streaming', false);

        -- Soal 7 untuk Materi 3
        INSERT INTO questions (text, material_id) VALUES ('Mengapa penggunaan hashtag (#) penting pada postingan media sosial tertentu?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Membantu mengkategorikan konten agar mudah dicari audiens relevan', true),
        (q_id, 'Menjamin postingan masuk ke daftar trending topic nasional', false),
        (q_id, 'Mengurangi ukuran kompresi gambar saat diunggah', false),
        (q_id, 'Sebagai syarat agar akun mendapatkan centang biru (verified)', false);

        -- Soal 8 untuk Materi 3
        INSERT INTO questions (text, material_id) VALUES ('Kapan waktu terbaik (best posting time) untuk mengunggah konten di media sosial?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Saat audiens target dari brand Anda terbukti paling aktif online', true),
        (q_id, 'Selalu tepat pada jam 12 malam ketika traffic server sepi', false),
        (q_id, 'Di pagi hari sebelum jam kantor dimulai untuk semua industri', false),
        (q_id, 'Setiap 2 jam sekali tanpa jeda untuk menjaga keaktifan akun', false);

        -- Soal 9 untuk Materi 3
        INSERT INTO questions (text, material_id) VALUES ('Manakah yang merupakan praktik buruk dalam meningkatkan jumlah pengikut (followers)?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Membeli followers palsu melalui layanan bot pihak ketiga', true),
        (q_id, 'Mengadakan giveaway interaktif berhadiah produk relevan', false),
        (q_id, 'Berinteraksi secara konsisten di kolom komentar postingan audiens', false),
        (q_id, 'Membuat konten edukasi gratis secara konsisten setiap minggu', false);

        -- Soal 10 untuk Materi 3
        INSERT INTO questions (text, material_id) VALUES ('Apa tujuan dari pembuatan ''Editorial Calendar'' dalam media sosial?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Merencanakan, menjadwalkan, dan mengatur konsistensi konten yang akan dirilis', true),
        (q_id, 'Menghitung total pengeluaran gaji bulanan admin sosial media', false),
        (q_id, 'Mengirim pesan otomatis ke ribuan pengikut dalam satu klik', false),
        (q_id, 'Menganalisis keamanan enkripsi data akun dari serangan peretas', false);

    -- MATERI 4: 4. Search Engine Optimization (SEO)
    INSERT INTO materials (title, description, video_url, duration_minutes, order_index, course_id)
    VALUES ('4. Search Engine Optimization (SEO)', 'Teknik optimasi website agar tampil di halaman pertama Google secara organik.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 22, 4, course_record.id)
    RETURNING id INTO m_id;

        -- Soal 1 untuk Materi 4
        INSERT INTO questions (text, material_id) VALUES ('Apa fokus utama dari aktivitas On-Page SEO?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Mengoptimalkan elemen internal website seperti konten, meta tags, dan heading', true),
        (q_id, 'Mencari backlink eksternal dari website universitas atau pemerintahan', false),
        (q_id, 'Mengiklankan website melalui jaringan Google Display Network', false),
        (q_id, 'Memperbaiki performa kecepatan server hosting fisik milik penyedia luar', false);

        -- Soal 2 untuk Materi 4
        INSERT INTO questions (text, material_id) VALUES ('Dalam SEO, apa yang dimaksud dengan kata kunci ''Long-Tail Keyword''?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Frasa kata kunci spesifik (3 kata atau lebih) dengan volume pencarian lebih rendah namun konversi tinggi', true),
        (q_id, 'Kata kunci yang memiliki panjang karakter lebih dari 100 huruf', false),
        (q_id, 'Kata kunci yang hanya diletakkan di bagian paling bawah halaman website', false),
        (q_id, 'Kata kunci musiman yang hanya populer selama turnamen olahraga berlangsung', false);

        -- Soal 3 untuk Materi 4
        INSERT INTO questions (text, material_id) VALUES ('Apa fungsi dari tag ''Alt Text'' pada gambar dalam sebuah halaman website?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Membantu mesin pencari (Google bot) memahami isi atau konteks dari gambar tersebut', true),
        (q_id, 'Membuat gambar otomatis berputar 180 derajat ketika kursor diarahkan', false),
        (q_id, 'Memotong ukuran resolusi file gambar secara otomatis agar cepat dimuat', false),
        (q_id, 'Mencegah pihak lain mengunduh atau menyalin gambar dari website', false);

        -- Soal 4 untuk Materi 4
        INSERT INTO questions (text, material_id) VALUES ('Apa yang dimaksud dengan ''Backlink'' dalam dunia SEO?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Tautan dari website eksternal yang mengarah ke halaman website Anda', true),
        (q_id, 'Tombol kembali (back) pada browser internet saat mengunjungi website', false),
        (q_id, 'Cadangan data (backup link) jika server website utama mengalami kendala', false),
        (q_id, 'Tautan yang menghubungkan menu beranda ke halaman profil di dalam situs', false);

        -- Soal 5 untuk Materi 4
        INSERT INTO questions (text, material_id) VALUES ('Apa indikator utama dari metrik ''Bounce Rate'' di Google Analytics?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Persentase pengunjung yang langsung keluar setelah hanya melihat satu halaman saja', true),
        (q_id, 'Jumlah klik pada tombol navigasi utama di bagian atas website', false),
        (q_id, 'Kecepatan waktu pemuatan gambar utama dalam satuan milidetik', false),
        (q_id, 'Persentase transaksi sukses yang dibatalkan oleh pembeli', false);

        -- Soal 6 untuk Materi 4
        INSERT INTO questions (text, material_id) VALUES ('Bagian manakah dari struktur artikel berikut yang paling direkomendasikan untuk menaruh kata kunci utama?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Judul (H1), paragraf pertama, sub-heading (H2), dan Meta Description', true),
        (q_id, 'Hanya di bagian penutup artikel agar tidak merusak keindahan teks', false),
        (q_id, 'Di dalam file CSS layout agar tidak terlihat oleh pembaca manusia', false),
        (q_id, 'Diulangi setiap 3 kata sekali di sepanjang artikel tanpa peduli tata bahasa', false);

        -- Soal 7 untuk Materi 4
        INSERT INTO questions (text, material_id) VALUES ('Apa fungsi dari file ''sitemap.xml'' bagi optimasi website?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Memberikan peta daftar halaman situs kepada robot Google agar mudah diindeks', true),
        (q_id, 'Mengamankan database website dari serangan injeksi SQL berbahaya', false),
        (q_id, 'Mempercantik tampilan font tulisan pada hasil penelusuran search engine', false),
        (q_id, 'Menyediakan navigasi peta GPS lokasi kantor fisik perusahaan', false);

        -- Soal 8 untuk Materi 4
        INSERT INTO questions (text, material_id) VALUES ('Apa kepanjangan dari SERP dalam dunia optimasi mesin pencari?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Search Engine Result Page (Halaman hasil pencarian)', true),
        (q_id, 'Secure Encryption Routing Protocol (Protokol keamanan web)', false),
        (q_id, 'System Evaluation and Research Program (Program riset sistem)', false),
        (q_id, 'Search Engine Relevance Percentage (Persentase relevansi)', false);

        -- Soal 9 untuk Materi 4
        INSERT INTO questions (text, material_id) VALUES ('Metrik ''Domain Authority'' (DA) menggambarkan tentang...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Prediksi seberapa baik reputasi dan peluang ranking website di hasil pencarian', true),
        (q_id, 'Harga sewa tahunan nama domain website di registrasi penyedia', false),
        (q_id, 'Jumlah total admin yang memiliki hak akses penuh ke dashboard website', false),
        (q_id, 'Tingkat keamanan sertifikat SSL yang terpasang pada nama domain', false);

        -- Soal 10 untuk Materi 4
        INSERT INTO questions (text, material_id) VALUES ('Praktik ilegal memanipulasi ranking pencarian dengan menumpuk kata kunci secara berlebihan disebut...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Keyword Stuffing (Black-Hat SEO)', true),
        (q_id, 'Keyword Research (White-Hat SEO)', false),
        (q_id, 'Link Building (Off-Page SEO)', false),
        (q_id, 'Internal Linking (On-Page SEO)', false);

    -- MATERI 5: 5. Content Marketing & Copywriting
    INSERT INTO materials (title, description, video_url, duration_minutes, order_index, course_id)
    VALUES ('5. Content Marketing & Copywriting', 'Strategi membuat konten yang menarik dan teknik penulisan persuasif (copywriting).', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 21, 5, course_record.id)
    RETURNING id INTO m_id;

        -- Soal 1 untuk Materi 5
        INSERT INTO questions (text, material_id) VALUES ('Formula copywriting klasik ''AIDA'' merupakan singkatan dari...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Attention, Interest, Desire, Action', true),
        (q_id, 'Awareness, Integration, Design, Assessment', false),
        (q_id, 'Analytics, Innovation, Development, Application', false),
        (q_id, 'Attraction, Information, Decision, Advertisement', false);

        -- Soal 2 untuk Materi 5
        INSERT INTO questions (text, material_id) VALUES ('Apa perbedaan mendasar antara copywriting dan content writing?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Copywriting berfokus mendorong tindakan instan (konversi), content writing berfokus mengedukasi/menghibur', true),
        (q_id, 'Copywriting hanya digunakan di koran, sedangkan content writing hanya di website', false),
        (q_id, 'Copywriting tidak memerlukan riset audiens sama sekali dibanding content writing', false),
        (q_id, 'Content writing selalu berbayar, sedangkan copywriting selalu dikerjakan gratis', false);

        -- Soal 3 untuk Materi 5
        INSERT INTO questions (text, material_id) VALUES ('Apa yang dimaksud dengan ''Headline'' dalam sebuah materi promosi?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Judul utama yang dirancang khusus untuk menarik perhatian pembaca secara instan', true),
        (q_id, 'Teks berukuran kecil di bagian paling bawah brosur yang berisi nomor kontak', false),
        (q_id, 'Gambar ilustrasi latar belakang dari landing page iklan berbayar', false),
        (q_id, 'Daftar menu navigasi utama di bagian atas website resmi', false);

        -- Soal 4 untuk Materi 5
        INSERT INTO questions (text, material_id) VALUES ('Dalam content marketing, apa karakteristik utama dari ''Evergreen Content''?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Konten yang topiknya tetap relevan dan dicari audiens dalam jangka panjang', true),
        (q_id, 'Konten yang khusus membahas kelestarian lingkungan dan alam hijau', false),
        (q_id, 'Postingan media sosial yang hanya bisa diunggah pada saat musim semi', false),
        (q_id, 'Konten yang dibuat secara instan tanpa melalui proses perencanaan', false);

        -- Soal 5 untuk Materi 5
        INSERT INTO questions (text, material_id) VALUES ('Apa definisi dari ''Pain Point'' dalam penulisan konten dan copywriting?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Masalah, kendala, atau frustrasi spesifik yang dialami calon pelanggan', true),
        (q_id, 'Ukuran batas maksimal jumlah kata dalam satu paragraf artikel', false),
        (q_id, 'Kritik pedas yang diberikan oleh kompetitor terhadap brand kita', false),
        (q_id, 'Kesalahan ejaan (typo) yang terjadi di dalam artikel pemasaran', false);

        -- Soal 6 untuk Materi 5
        INSERT INTO questions (text, material_id) VALUES ('Apa yang dimaksud dengan ''Lead Magnet'' dalam strategi content marketing?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Penawaran konten bernilai tinggi secara gratis sebagai penukar informasi kontak prospek', true),
        (q_id, 'Alat berupa magnet fisik yang digunakan untuk menarik perhatian pengunjung pameran', false),
        (q_id, 'Metode memblokir konten website agar tidak bisa disalin oleh kompetitor', false),
        (q_id, 'Sistem pembayaran otomatis menggunakan mata uang kripto di website', false);

        -- Soal 7 untuk Materi 5
        INSERT INTO questions (text, material_id) VALUES ('Mengapa teknik ''Storytelling'' sangat efektif dalam copywriting?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Mampu membangun ikatan emosional dan membuat pesan brand lebih mudah diingat', true),
        (q_id, 'Menghemat waktu penulisan karena tidak memerlukan tata bahasa yang baik', false),
        (q_id, 'Membuat artikel otomatis menduduki peringkat pertama di pencarian Google', false),
        (q_id, 'Menghilangkan kewajiban menyertakan Call to Action (CTA) di akhir promosi', false);

        -- Soal 8 untuk Materi 5
        INSERT INTO questions (text, material_id) VALUES ('Mana contoh kalimat yang merepresentasikan Call to Action (CTA) yang baik dan jelas?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, '''Beli Sekarang dan Dapatkan Diskon 50% Hanya Hari Ini!''', true),
        (q_id, '''Kami adalah perusahaan yang berdiri sejak tahun 1998 di Jakarta.''', false),
        (q_id, '''Ada banyak jenis produk kecantikan yang dijual di pasar saat ini.''', false),
        (q_id, '''Mungkin Anda tertarik untuk membaca artikel blog kami yang lain.''', false);

        -- Soal 9 untuk Materi 5
        INSERT INTO questions (text, material_id) VALUES ('Strategi utama content marketing berpusat pada pembuatan konten yang bersifat...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Konsisten, bernilai (valuable), relevan, dan edukatif bagi target audiens', true),
        (q_id, 'Kontroversial, provokatif, dan berfokus menyerang brand kompetitor', false),
        (q_id, 'Murah, cepat diproduksi, dan tidak memerlukan keaslian data', false),
        (q_id, 'Sarat dengan iklan produk langsung di setiap kalimatnya', false);

        -- Soal 10 untuk Materi 5
        INSERT INTO questions (text, material_id) VALUES ('Teknik membandingkan dua versi copywriting (A dan B) untuk mengukur performa disebut...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'A/B Testing (Split Testing)', true),
        (q_id, 'AIDA Evaluation', false),
        (q_id, 'Keyword Analysis', false),
        (q_id, 'SWOT Assessment', false);

    -- MATERI 6: 6. Paid Ads (Google & Meta Ads)
    INSERT INTO materials (title, description, video_url, duration_minutes, order_index, course_id)
    VALUES ('6. Paid Ads (Google & Meta Ads)', 'Cara menjalankan iklan berbayar yang efektif dan mengoptimalkan anggaran iklan.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 29, 6, course_record.id)
    RETURNING id INTO m_id;

        -- Soal 1 untuk Materi 6
        INSERT INTO questions (text, material_id) VALUES ('Apa kepanjangan dari istilah CPC dalam dunia periklanan digital?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Cost Per Click (Biaya per satu kali klik iklan)', true),
        (q_id, 'Campaign Performance Control (Kontrol performa kampanye)', false),
        (q_id, 'Cost Per Conversion (Biaya per konversi)', false),
        (q_id, 'Customer Purchase Cost (Biaya pembelian pelanggan)', false);

        -- Soal 2 untuk Materi 6
        INSERT INTO questions (text, material_id) VALUES ('Apa yang dimaksud dengan strategi ''Retargeting'' atau ''Remarketing''?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Menampilkan iklan khusus kepada orang yang sebelumnya sudah berinteraksi dengan website/brand Anda', true),
        (q_id, 'Mengganti target pasar utama dengan target baru karena target lama dinilai gagal', false),
        (q_id, 'Mengubah seluruh kata kunci pencarian iklan berbayar di tengah jalan', false),
        (q_id, 'Mengirimkan brosur promosi cetak langsung ke alamat rumah calon pembeli', false);

        -- Soal 3 untuk Materi 6
        INSERT INTO questions (text, material_id) VALUES ('Bagaimana cara menghitung metrik ROAS (Return on Ad Spend)?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Pendapatan Kotor dari Iklan / Biaya Pengeluaran Iklan', true),
        (q_id, '(Jumlah Klik / Jumlah Impresi) x 100%', false),
        (q_id, 'Biaya Iklan Keseluruhan / Jumlah Konversi', false),
        (q_id, 'Laba Bersih Perusahaan / Nilai Investasi Saham Pemasaran', false);

        -- Soal 4 untuk Materi 6
        INSERT INTO questions (text, material_id) VALUES ('Apa fungsi utama dari pemasangan kode ''Facebook Pixel'' (Meta Pixel) pada website?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Melacak aktivitas pengunjung website untuk mengukur dan mengoptimalkan iklan Meta Ads', true),
        (q_id, 'Meningkatkan kecepatan akses pemuatan halaman website di browser', false),
        (q_id, 'Menghalau serangan spammer dan robot internet pada formulir kontak', false),
        (q_id, 'Mengubah tampilan layout website agar ramah tampilan mobile', false);

        -- Soal 5 untuk Materi 6
        INSERT INTO questions (text, material_id) VALUES ('Dalam Google Ads, metrik ''Quality Score'' ditentukan oleh variabel...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Relevansi kata kunci, CTR yang diharapkan, dan kualitas halaman landas (landing page)', true),
        (q_id, 'Total saldo anggaran deposit iklan yang dimiliki oleh pengiklan', false),
        (q_id, 'Jumlah kata dalam artikel blog dan reputasi domain authority website', false),
        (q_id, 'Lokasi geografis kantor fisik pengiklan dengan server Google terdekat', false);

        -- Soal 6 untuk Materi 6
        INSERT INTO questions (text, material_id) VALUES ('Apa itu ''CPM'' (Cost Per Mille) dalam penentuan tarif iklan digital?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Biaya yang dibayarkan pengiklan untuk setiap 1.000 kali penayangan (impresi) iklan', true),
        (q_id, 'Biaya tetap bulanan yang dibayarkan kepada agensi pengelola iklan', false),
        (q_id, 'Biaya rata-rata untuk mendapatkan satu pelanggan setia baru', false),
        (q_id, 'Komisi persentase untuk influencer dari setiap produk yang terjual', false);

        -- Soal 7 untuk Materi 6
        INSERT INTO questions (text, material_id) VALUES ('Iklan berbayar berbentuk teks yang muncul di hasil pencarian teratas Google disebut...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Search Ads', true),
        (q_id, 'Display Ads', false),
        (q_id, 'Video Ads', false),
        (q_id, 'Social Ads', false);

        -- Soal 8 untuk Materi 6
        INSERT INTO questions (text, material_id) VALUES ('Apa kegunaan utama dari melakukan ''A/B Testing'' pada elemen materi iklan?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Menemukan kombinasi gambar/teks yang menghasilkan konversi terbaik', true),
        (q_id, 'Mendapatkan izin tayang iklan dari pemerintah setempat', false),
        (q_id, 'Menghapus iklan yang melanggar hak cipta brand kompetitor', false),
        (q_id, 'Membagi anggaran iklan secara merata ke seluruh negara di dunia', false);

        -- Soal 9 untuk Materi 6
        INSERT INTO questions (text, material_id) VALUES ('Istilah ''Lookalike Audience'' pada Meta Ads merujuk pada...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Audiens baru yang memiliki karakteristik serupa dengan audiens kustom yang sudah ada', true),
        (q_id, 'Daftar pengguna yang memiliki nama profil serupa dengan admin halaman', false),
        (q_id, 'Kelompok audiens yang diblokir karena dinilai sering melakukan klik palsu', false),
        (q_id, 'Pengguna yang pernah memberikan komentar negatif di postingan iklan', false);

        -- Soal 10 untuk Materi 6
        INSERT INTO questions (text, material_id) VALUES ('Apa indikasi bahwa sebuah kampanye iklan berbayar mengalami ''Ad Fatigue''?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Performa iklan menurun karena audiens sudah bosan melihat iklan yang sama berulang kali', true),
        (q_id, 'Akun iklan ditangguhkan (suspend) oleh Google karena melanggar kebijakan', false),
        (q_id, 'Server website mengalami crash akibat lonjakan traffic pengunjung iklan', false),
        (q_id, 'Biaya per klik (CPC) menjadi sangat murah di bawah perkiraan semula', false);

    -- MATERI 7: 7. Email Marketing & Automation
    INSERT INTO materials (title, description, video_url, duration_minutes, order_index, course_id)
    VALUES ('7. Email Marketing & Automation', 'Strategi mengumpulkan leads dan merawat hubungan pelanggan melalui email otomatis.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 16, 7, course_record.id)
    RETURNING id INTO m_id;

        -- Soal 1 untuk Materi 7
        INSERT INTO questions (text, material_id) VALUES ('Metrik ''Open Rate'' dalam email marketing didefinisikan sebagai...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Persentase jumlah email yang dibuka dibandingkan jumlah email yang terkirim sukses', true),
        (q_id, 'Jumlah penerima yang langsung menghapus email tanpa membacanya terlebih dahulu', false),
        (q_id, 'Persentase klik pada tombol Call to Action (CTA) di dalam isi email', false),
        (q_id, 'Rata-rata waktu yang dihabiskan penerima untuk membaca seluruh isi email', false);

        -- Soal 2 untuk Materi 7
        INSERT INTO questions (text, material_id) VALUES ('Apa yang dimaksud dengan ''Email Automation''?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Sistem pengiriman email otomatis berdasarkan tindakan (trigger) spesifik dari pengguna', true),
        (q_id, 'Alat pembuat teks email otomatis menggunakan kecerdasan buatan (AI) tanpa editing', false),
        (q_id, 'Sistem otomatis untuk membalas komplain pelanggan dengan template kaku', false),
        (q_id, 'Pengiriman email promosi ke jutaan alamat email acak secara massal', false);

        -- Soal 3 untuk Materi 7
        INSERT INTO questions (text, material_id) VALUES ('Proses ''Double Opt-In'' bertujuan untuk...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Memastikan pemilik email mengonfirmasi ulang pendaftaran melalui link verifikasi', true),
        (q_id, 'Mengirimkan dua email promosi sekaligus kepada satu pelanggan setiap hari', false),
        (q_id, 'Mendaftarkan pengguna ke dalam dua kategori bisnis yang berbeda sekaligus', false),
        (q_id, 'Melakukan pengisian formulir pendaftaran sebanyak dua kali untuk validasi', false);

        -- Soal 4 untuk Materi 7
        INSERT INTO questions (text, material_id) VALUES ('Apa yang dimaksud dengan ''Segmentasi Email List''?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Membagi daftar kontak email menjadi kelompok kecil berdasarkan karakteristik atau perilaku khusus', true),
        (q_id, 'Menghapus alamat email yang sudah tidak aktif dari database pemasaran', false),
        (q_id, 'Mengenkripsi isi pesan email agar tidak bisa dibaca oleh penyedia server', false),
        (q_id, 'Mengelompokkan email masuk berdasarkan tingkat kepentingan komplain pelanggan', false);

        -- Soal 5 untuk Materi 7
        INSERT INTO questions (text, material_id) VALUES ('Apa tindakan terbaik untuk menurunkan ''Spam Rate'' kampanye email Anda?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Mengirim email hanya kepada orang yang telah memberikan izin (opt-in) secara sukarela', true),
        (q_id, 'Menulis subjek email dengan huruf kapital semua dan banyak tanda seru', false),
        (q_id, 'Menggunakan trik kata kunci menipu seperti ''Anda Menang Undian 1 Miliar!''', false),
        (q_id, 'Menyembunyikan tombol unsubscribe di bagian footer email promosi', false);

        -- Soal 6 untuk Materi 7
        INSERT INTO questions (text, material_id) VALUES ('Apa fungsi utama dari ''Welcome Email''?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Menyambut pelanggan baru secara instan dan membangun impresi awal yang baik', true),
        (q_id, 'Menawarkan produk termahal perusahaan di hari pertama pendaftaran pelanggan', false),
        (q_id, 'Meminta konfirmasi detail nomor rekening bank milik pelanggan untuk verifikasi', false),
        (q_id, 'Menginformasikan jadwal libur hari raya seluruh karyawan perusahaan', false);

        -- Soal 7 untuk Materi 7
        INSERT INTO questions (text, material_id) VALUES ('Metrik ''Bounce Rate'' pada email marketing menunjukkan...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Persentase email yang gagal dikirim dan ditolak oleh server penerima', true),
        (q_id, 'Persentase penerima email yang langsung melakukan transaksi pembelian', false),
        (q_id, 'Jumlah orang yang membagikan isi email ke media sosial pribadi mereka', false),
        (q_id, 'Rata-rata frekuensi penerima membuka kembali email yang sama', false);

        -- Soal 8 untuk Materi 7
        INSERT INTO questions (text, material_id) VALUES ('Mengapa personalisasi (contoh menyisipkan nama depan penerima) krusial dalam email marketing?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Meningkatkan relevansi, keterikatan emosional, dan tingkat open rate email', true),
        (q_id, 'Merupakan kewajiban hukum internasional dalam berkirim surat elektronik', false),
        (q_id, 'Mempercepat waktu pengiriman email dari server lokal ke server global', false),
        (q_id, 'Menjamin email tersebut terbebas dari pemindaian virus oleh sistem operasi', false);

        -- Soal 9 untuk Materi 7
        INSERT INTO questions (text, material_id) VALUES ('Metrik ''Unsubscribe Rate'' yang sehat berada pada rentang...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Di bawah 0.5% (sangat kecil menunjukkan audiens menyukai konten Anda)', true),
        (q_id, 'Antara 10% hingga 20% agar daftar kontak cepat bersih dari pengguna pasif', false),
        (q_id, 'Tepat 50% sebagai indikator keseimbangan antara prospek baru dan lama', false),
        (q_id, 'Tidak perlu diukur karena membatalkan langganan adalah hak mutlak konsumen', false);

        -- Soal 10 untuk Materi 7
        INSERT INTO questions (text, material_id) VALUES ('Apa kepanjangan dari CTA yang sering disisipkan di dalam email promosi?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Call to Action', true),
        (q_id, 'Customer Tracking Analysis', false),
        (q_id, 'Campaign Trigger Automation', false),
        (q_id, 'Click to Account', false);

    -- MATERI 8: 8. Affiliate & Influencer Marketing
    INSERT INTO materials (title, description, video_url, duration_minutes, order_index, course_id)
    VALUES ('8. Affiliate & Influencer Marketing', 'Bekerja sama dengan pihak ketiga untuk memperluas jangkauan promosi produk.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 24, 8, course_record.id)
    RETURNING id INTO m_id;

        -- Soal 1 untuk Materi 8
        INSERT INTO questions (text, material_id) VALUES ('Bagaimana cara kerja dasar dari sistem Affiliate Marketing?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Membayar komisi kepada promotor afiliasi untuk setiap penjualan sukses lewat link rujukan unik mereka', true),
        (q_id, 'Membayar gaji bulanan tetap kepada afiliasi untuk memposting brosur promosi di medsos', false),
        (q_id, 'Memberikan saham kepemilikan perusahaan kepada pihak ketiga yang beriklan', false),
        (q_id, 'Memaksa pelanggan lama untuk menjual produk kita ke kerabat terdekat mereka', false);

        -- Soal 2 untuk Materi 8
        INSERT INTO questions (text, material_id) VALUES ('Berdasarkan jumlah pengikut, tipe influencer dengan jumlah pengikut antara 1.000 - 10.000 disebut...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Nano Influencer', true),
        (q_id, 'Micro Influencer', false),
        (q_id, 'Macro Influencer', false),
        (q_id, 'Mega/Celebrity Influencer', false);

        -- Soal 3 untuk Materi 8
        INSERT INTO questions (text, material_id) VALUES ('Apa keuntungan utama bekerja sama dengan Micro atau Nano Influencer dibanding Mega Influencer?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Memiliki tingkat interaksi (engagement rate) yang tinggi dan biaya kerja sama lebih terjangkau', true),
        (q_id, 'Dipastikan memiliki jangkauan (reach) iklan ke seluruh dunia secara instan', false),
        (q_id, 'Selalu memiliki tim produksi video profesional berskala bioskop pribadi', false),
        (q_id, 'Tidak membutuhkan kontrak kerja sama hukum tertulis saat kolaborasi', false);

        -- Soal 4 untuk Materi 8
        INSERT INTO questions (text, material_id) VALUES ('Apa yang dimaksud dengan ''KOL'' dalam konteks pemasaran influencer?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Key Opinion Leader (Tokoh ahli yang memiliki pengaruh besar di bidangnya)', true),
        (q_id, 'Keyword Optimization Link (Optimasi kata kunci tautan luar)', false),
        (q_id, 'Knowledge Output Logic (Sistem transfer informasi pemasaran)', false),
        (q_id, 'Key Operator License (Lisensi resmi pengelola agensi periklanan)', false);

        -- Soal 5 untuk Materi 8
        INSERT INTO questions (text, material_id) VALUES ('Metrik utama untuk mengevaluasi kualitas performa konten seorang influencer adalah...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Engagement Rate (ER) dan kualitas konten yang relevan dengan brand', true),
        (q_id, 'Jumlah saldo tabungan dan tahun pembuatan akun media sosial', false),
        (q_id, 'Jumlah total postingan foto selfie yang diunggah di profil mereka', false),
        (q_id, 'Merek smartphone yang mereka gunakan untuk merekam konten video', false);

        -- Soal 6 untuk Materi 8
        INSERT INTO questions (text, material_id) VALUES ('Mengapa pernyataan ''Disclosure'' (keterbukaan sponsor/iklan) penting dalam postingan influencer?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Membangun transparansi dan mematuhi etika hukum perlindungan konsumen', true),
        (q_id, 'Agar postingan tersebut otomatis disembunyikan dari algoritma pencarian', false),
        (q_id, 'Sebagai alat untuk menuntut influencer jika target penjualan tidak tercapai', false),
        (q_id, 'Merupakan syarat agar influencer mendapatkan komisi tambahan dari platform', false);

        -- Soal 7 untuk Materi 8
        INSERT INTO questions (text, material_id) VALUES ('Apa fungsi dari kode pelacak unik (Affiliate Link) pada program afiliasi?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Mencatat data transaksi pembelian secara otomatis untuk dikaitkan dengan akun afiliasi tertentu', true),
        (q_id, 'Memblokir pembeli yang terdeteksi memesan barang palsu dari kompetitor', false),
        (q_id, 'Mempercepat proses pengemasan barang di dalam gudang logistik', false),
        (q_id, 'Membatasi jumlah transaksi yang bisa dilakukan pembeli dalam satu hari', false);

        -- Soal 8 untuk Materi 8
        INSERT INTO questions (text, material_id) VALUES ('Tipe kerja sama jangka panjang di mana seorang figur publik secara konsisten mempromosikan satu brand disebut...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Brand Ambassador', true),
        (q_id, 'Product Endorsement', false),
        (q_id, 'Affiliate Member', false),
        (q_id, 'Paid Collaboration', false);

        -- Soal 9 untuk Materi 8
        INSERT INTO questions (text, material_id) VALUES ('Dokumen profil, kumpulan portofolio kerja sama, dan rincian tarif jasa seorang influencer disebut...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Media Kit', true),
        (q_id, 'Resume Pekerjaan', false),
        (q_id, 'Business Plan', false),
        (q_id, 'Editorial Calendar', false);

        -- Soal 10 untuk Materi 8
        INSERT INTO questions (text, material_id) VALUES ('Apa risiko utama bekerja sama dengan influencer yang memiliki pengikut palsu (fake followers/bot)?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Iklan tidak akan menjangkau audiens nyata dan ROI menjadi sangat rendah', true),
        (q_id, 'Akun media sosial brand Anda akan otomatis diblokir oleh platform', false),
        (q_id, 'Biaya pajak iklan perusahaan akan mengalami kenaikan secara mendadak', false),
        (q_id, 'Produk yang dikirimkan ke influencer akan mengalami kerusakan di jalan', false);

    -- MATERI 9: 9. Web Analytics & Tracking
    INSERT INTO materials (title, description, video_url, duration_minutes, order_index, course_id)
    VALUES ('9. Web Analytics & Tracking', 'Membaca data performa marketing menggunakan Google Analytics dan Pixel.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 27, 9, course_record.id)
    RETURNING id INTO m_id;

        -- Soal 1 untuk Materi 9
        INSERT INTO questions (text, material_id) VALUES ('Apa fungsi utama dari tools Google Analytics dalam dunia bisnis digital?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Menganalisis, melacak, dan melaporkan data lalu lintas (traffic) pengunjung website', true),
        (q_id, 'Membuat desain layout website secara otomatis berbasis AI tanpa coding', false),
        (q_id, 'Melakukan optimasi kecepatan bandwidth server secara berkala', false),
        (q_id, 'Mengamankan kredensial password admin website dari serangan hacker', false);

        -- Soal 2 untuk Materi 9
        INSERT INTO questions (text, material_id) VALUES ('Metrik ''Unique Visitors'' menggambarkan...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Jumlah individu unik yang mengunjungi website Anda dalam periode waktu tertentu', true),
        (q_id, 'Total klik yang dilakukan pada satu elemen gambar di dalam halaman web', false),
        (q_id, 'Pengunjung yang membuka website menggunakan perangkat sistem operasi langka', false),
        (q_id, 'Pengunjung yang melakukan transaksi dengan metode pembayaran kartu kredit', false);

        -- Soal 3 untuk Materi 9
        INSERT INTO questions (text, material_id) VALUES ('Saluran traffic ''Organic Search'' merujuk pada pengunjung website yang berasal dari...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Hasil pencarian tidak berbayar di mesin pencari seperti Google', true),
        (q_id, 'Iklan banner yang dipasang di berbagai portal berita populer', false),
        (q_id, 'Mengetik langsung nama domain website secara lengkap di address bar browser', false),
        (q_id, 'Tautan rekomendasi yang dikirimkan melalui aplikasi email pemasaran', false);

        -- Soal 4 untuk Materi 9
        INSERT INTO questions (text, material_id) VALUES ('Apa kegunaan utama dari menambahkan parameter ''UTM'' pada tautan URL kampanye Anda?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Melacak asal sumber, media, dan nama kampanye secara detail di dashboard analitik', true),
        (q_id, 'Mengubah tampilan tautan URL yang panjang agar menjadi lebih pendek dan estetis', false),
        (q_id, 'Meningkatkan kecepatan respon server ketika tautan tersebut diklik pengguna', false),
        (q_id, 'Memasang proteksi enkripsi data agar tautan aman dari penyadapan', false);

        -- Soal 5 untuk Materi 9
        INSERT INTO questions (text, material_id) VALUES ('Visualisasi grafis yang menunjukkan area mana saja dari halaman web yang paling sering diklik atau dilihat disebut...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Heatmap', true),
        (q_id, 'Mindmap', false),
        (q_id, 'Sitemap', false),
        (q_id, 'Wireframe', false);

        -- Soal 6 untuk Materi 9
        INSERT INTO questions (text, material_id) VALUES ('Metrik ''Session Duration'' mengukur tentang...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Rata-rata durasi waktu yang dihabiskan pengunjung selama satu kali kunjungan di website', true),
        (q_id, 'Selisih waktu antara pendaftaran akun hingga keputusan pembelian pertama', false),
        (q_id, 'Batas waktu kedaluwarsa login admin di dashboard pengelolaan website', false),
        (q_id, 'Durasi pemeliharaan rutin (maintenance downtime) server web bulanan', false);

        -- Soal 7 untuk Materi 9
        INSERT INTO questions (text, material_id) VALUES ('Penyebab utama nilai ''Bounce Rate'' website Anda tergolong sangat tinggi adalah...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Konten landing page tidak relevan dengan iklan atau waktu loading web sangat lambat', true),
        (q_id, 'Website memiliki terlalu banyak pilihan metode pembayaran digital', false),
        (q_id, 'Tulisan konten artikel terlalu mendalam dan penuh riset data akurat', false),
        (q_id, 'Desain tata letak website terlalu modern dan dinamis menggunakan animasi', false);

        -- Soal 8 untuk Materi 9
        INSERT INTO questions (text, material_id) VALUES ('Di Google Analytics, apa perbedaan antara ''Dimension'' dan ''Metric''?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Dimension adalah atribut data kualitatif (kota, browser), sedangkan Metric adalah nilai kuantitatif (angka/hitungan)', true),
        (q_id, 'Dimension adalah ukuran resolusi layar pengunjung, sedangkan Metric adalah sistem metrik pengukuran berat', false),
        (q_id, 'Dimension mengukur jumlah admin website, sedangkan Metric mengukur kepuasan pelanggan', false),
        (q_id, 'Tidak ada perbedaan, kedua istilah tersebut merujuk pada satu hal yang sama di analytics', false);

        -- Soal 9 untuk Materi 9
        INSERT INTO questions (text, material_id) VALUES ('Apa itu ''Conversion Funnel'' dalam analisis perilaku web?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Representasi visual langkah-langkah yang dilalui pengunjung hingga menyelesaikan tujuan konversi', true),
        (q_id, 'Sistem penyaringan email otomatis untuk menyortir kontak prospek pasif', false),
        (q_id, 'Alat fisik yang dipasang di server untuk membagi beban traffic kunjungan', false),
        (q_id, 'Metode untuk memblokir alamat IP pengunjung yang mencurigakan', false);

        -- Soal 10 untuk Materi 9
        INSERT INTO questions (text, material_id) VALUES ('Mengapa data histori analitik web penting untuk dilaporkan secara berkala?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Membantu mengambil keputusan strategis berbasis data (data-driven decisions) untuk optimasi ROI', true),
        (q_id, 'Sebagai pembuktian formalitas jam kerja divisi IT ke jajaran direktur', false),
        (q_id, 'Agar kapasitas memori penyimpanan database hosting cepat dikosongkan kembali', false),
        (q_id, 'Memenuhi syarat wajib kelulusan audit pajak penjualan tahunan perusahaan', false);

    -- MATERI 10: 10. Menyusun Strategi Digital Terpadu
    INSERT INTO materials (title, description, video_url, duration_minutes, order_index, course_id)
    VALUES ('10. Menyusun Strategi Digital Terpadu', 'Menggabungkan semua elemen marketing menjadi satu strategi kampanye yang utuh.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 16, 10, course_record.id)
    RETURNING id INTO m_id;

        -- Soal 1 untuk Materi 10
        INSERT INTO questions (text, material_id) VALUES ('Apa yang dimaksud dengan pendekatan ''Omnichannel'' dalam strategi pemasaran?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Integrasi yang mulus antara seluruh saluran komunikasi digital dan fisik untuk pengalaman pelanggan yang konsisten', true),
        (q_id, 'Fokus promosi produk hanya menggunakan satu saluran digital tunggal yang paling murah biaya operasinya', false),
        (q_id, 'Strategi beriklan secara membabi buta di semua stasiun televisi nasional secara serentak', false),
        (q_id, 'Menghubungi pelanggan di waktu malam hari secara terus-menerus di berbagai media sosial', false);

        -- Soal 2 untuk Materi 10
        INSERT INTO questions (text, material_id) VALUES ('Empat pilar utama dalam konsep Pemasaran Klasik (4P) adalah...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Product, Price, Place, Promotion', true),
        (q_id, 'Plan, Process, Performance, Profit', false),
        (q_id, 'People, Positioning, Platform, Publicity', false),
        (q_id, 'Purity, Partnership, Penetration, Power', false);

        -- Soal 3 untuk Materi 10
        INSERT INTO questions (text, material_id) VALUES ('Bagaimana cara menentukan alokasi anggaran (budget allocation) yang ideal untuk strategi digital marketing terpadu?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Menganalisis data performa historis (ROI/ROAS) tiap saluran dan memprioritaskan yang berefisiensi tinggi', true),
        (q_id, 'Membagi rata anggaran ke semua saluran promosi tanpa memedulikan hasil performa transaksi', false),
        (q_id, 'Mengalokasikan 100% anggaran hanya pada saluran terbaru yang sedang populer di kalangan remaja', false),
        (q_id, 'Menyerahkan seluruh keputusan anggaran kepada agensi luar tanpa laporan rincian pengeluaran', false);

        -- Soal 4 untuk Materi 10
        INSERT INTO questions (text, material_id) VALUES ('Tujuan utama dari strategi ''Customer Retention'' adalah...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Mempertahankan pelanggan yang sudah ada agar melakukan pembelian berulang (loyalitas)', true),
        (q_id, 'Mencegah pelanggan baru melihat daftar harga produk yang dijual kompetitor', false),
        (q_id, 'Memaksa pelanggan untuk memberikan ulasan bintang lima di Google Maps', false),
        (q_id, 'Menghapus database data diri pelanggan yang dinilai pasif berbelanja', false);

        -- Soal 5 untuk Materi 10
        INSERT INTO questions (text, material_id) VALUES ('Penyelarasan pesan promosi dan branding agar konsisten di semua saluran media disebut...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Integrated Marketing Communication (IMC)', true),
        (q_id, 'Customer Relationship Management (CRM)', false),
        (q_id, 'Search Engine Marketing (SEM)', false),
        (q_id, 'Search Engine Optimization (SEO)', false);

        -- Soal 6 untuk Materi 10
        INSERT INTO questions (text, material_id) VALUES ('Apa langkah paling awal yang wajib ditentukan sebelum meluncurkan kampanye strategi digital marketing terpadu?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Menetapkan Campaign Objective (tujuan kampanye) yang spesifik dan terukur (SMART)', true),
        (q_id, 'Membuat desain brosur visual beresolusi ultra-HD di aplikasi pengedit gambar', false),
        (q_id, 'Menyewa influencer terkenal dengan tarif termahal untuk memposting produk', false),
        (q_id, 'Menandatangani kontrak kerja sama sewa server hosting baru dengan kapasitas terbesar', false);

        -- Soal 7 untuk Materi 10
        INSERT INTO questions (text, material_id) VALUES ('Strategi menawarkan produk tambahan yang bernilai lebih tinggi atau upgrade dari produk yang dipilih pelanggan disebut...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Up-selling', true),
        (q_id, 'Cross-selling', false),
        (q_id, 'Down-selling', false),
        (q_id, 'Direct-selling', false);

        -- Soal 8 untuk Materi 10
        INSERT INTO questions (text, material_id) VALUES ('Apa peran dari CRM (Customer Relationship Management) dalam strategi terpadu?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Mengelola interaksi, data sejarah, dan menjaga hubungan baik dengan pelanggan sepanjang siklus hidup mereka', true),
        (q_id, 'Mengoptimalkan performa halaman website agar menduduki peringkat teratas mesin pencari secara organik', false),
        (q_id, 'Mencatat data keluar masuk barang fisik di dalam gudang inventaris perusahaan secara berkala', false),
        (q_id, 'Mengenkripsi lalu lintas koneksi internet jaringan internal kantor agar terhindar dari peretasan', false);

        -- Soal 9 untuk Materi 10
        INSERT INTO questions (text, material_id) VALUES ('Mengapa analisis kompetitor tetap diperlukan ketika kita menyusun strategi terpadu sendiri?', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Mengidentifikasi keunikan brand (USP) kita sendiri agar menonjol dibanding pesaing di pasar', true),
        (q_id, 'Mencari celah hukum untuk menggugat kompetitor atas klaim keunggulan produk mereka', false),
        (q_id, 'Meniru persis seluruh isi copywriting landing page promosi milik kompetitor', false),
        (q_id, 'Menurunkan harga jual produk kita secara drastis hingga di bawah biaya produksi modal', false);

        -- Soal 10 untuk Materi 10
        INSERT INTO questions (text, material_id) VALUES ('Indikator utama keberhasilan kampanye digital terpadu dinilai berdasarkan...', m_id) RETURNING id INTO q_id;
        INSERT INTO options (question_id, text, is_correct) VALUES
        (q_id, 'Pencapaian KPI utama yang selaras dengan tujuan bisnis akhir (seperti peningkatan penjualan/profit)', true),
        (q_id, 'Jumlah total pengikut baru di akun media sosial gabungan dalam periode satu bulan', false),
        (q_id, 'Jumlah pujian yang diterima tim kreatif dari rekan kerja di industri sejenis', false),
        (q_id, 'Besarnya total anggaran belanja yang berhasil dihabiskan divisi pemasaran sebelum akhir tahun', false);

END $$;
