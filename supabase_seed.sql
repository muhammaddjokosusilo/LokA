-- Data Dummy untuk Aplikasi LokA

-- 1. Insert Data Materi (Materials)
INSERT INTO materials (id, title, description, duration_minutes, video_url, order_index) VALUES
(1, 'Pengantar Karir Internasional', 'Mengenal dunia kerja global dan apa saja yang perlu dipersiapkan.', 45, 'https://example.com/video1.mp4', 1),
(2, 'Penyusunan CV Global', 'Cara membuat Curriculum Vitae standar internasional (ATS Friendly).', 60, 'https://example.com/video2.mp4', 2),
(3, 'Komunikasi Lintas Budaya', 'Strategi komunikasi efektif saat bekerja dengan tim dari berbagai negara.', 90, 'https://example.com/video3.mp4', 3),
(4, 'Simulasi Wawancara Kerja', 'Praktik wawancara dalam bahasa Inggris beserta pertanyaan menjebak.', 120, 'https://example.com/video4.mp4', 4),
(5, 'Etika Kerja Profesional', 'Mempelajari etos kerja dan budaya korporat di negara maju.', 45, 'https://example.com/video5.mp4', 5)
ON CONFLICT (id) DO NOTHING;

-- 2. Insert Data Soal (Questions) untuk Materi 1
INSERT INTO questions (id, material_id, text) VALUES
(1, 1, 'Apa langkah pertama yang paling penting saat mempersiapkan karir internasional?'),
(2, 1, 'Mengapa kemampuan bahasa Inggris sangat krusial dalam karir global?'),
(3, 2, 'Apa itu CV ATS Friendly?')
ON CONFLICT (id) DO NOTHING;

-- 3. Insert Data Pilihan Ganda (Options)
-- Soal 1
INSERT INTO options (question_id, text, is_correct) VALUES
(1, 'Mencetak kartu nama sebanyak-banyaknya', false),
(1, 'Memahami budaya kerja dari negara tujuan', true),
(1, 'Mengajukan pinjaman ke bank', false),
(1, 'Membeli pakaian mahal', false);

-- Soal 2
INSERT INTO options (question_id, text, is_correct) VALUES
(2, 'Untuk bisa terlihat lebih gaul', false),
(2, 'Karena merupakan bahasa pengantar bisnis internasional', true),
(2, 'Hanya sebagai syarat kelulusan kuliah', false),
(2, 'Agar mudah saat liburan', false);

-- Soal 3
INSERT INTO options (question_id, text, is_correct) VALUES
(3, 'CV yang penuh dengan desain grafis dan warna-warni', false),
(3, 'CV yang formatnya mudah dibaca oleh sistem pelacak pelamar otomatis', true),
(3, 'CV yang panjangnya lebih dari 5 halaman', false),
(3, 'CV yang ditulis dengan tulisan tangan', false);

-- Catatan:
-- Untuk tabel 'profiles', 'payments', dan 'documents', sebaiknya datanya dimasukkan langsung melalui aplikasi (Registrasi, Pembayaran) 
-- karena tabel 'profiles' memiliki relasi (Foreign Key) yang ketat dengan tabel 'auth.users' bawaan Supabase.
