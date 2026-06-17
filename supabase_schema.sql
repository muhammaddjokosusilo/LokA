-- Skema Database Supabase untuk LokA

-- 1. Buat custom type (enum) untuk role pengguna dan status
CREATE TYPE user_role AS ENUM ('user', 'admin');
CREATE TYPE payment_status AS ENUM ('pending', 'approved', 'rejected');
CREATE TYPE document_status AS ENUM ('pending', 'approved', 'rejected');

-- 2. Tabel Profiles (menyimpan data publik pengguna, otomatis terhubung dengan auth.users)
CREATE TABLE profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    role user_role DEFAULT 'user',
    phone_number TEXT,
    is_active BOOLEAN DEFAULT false, -- akan true jika admin approve payment
    subscription_end_date TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Mengaktifkan Row Level Security (RLS) di tabel profiles
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Policy untuk Profiles: User bisa melihat profil sendiri, Admin bisa melihat semua
CREATE POLICY "Users can view own profile" ON profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Admins can do everything on profiles" ON profiles
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
        )
    );

-- 3. Tabel Payments (Transaksi)
CREATE TABLE payments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    amount DECIMAL NOT NULL,
    payment_method TEXT NOT NULL, -- 'bank', 'dana', 'qris'
    proof_url TEXT NOT NULL, -- URL file gambar bukti bayar di Storage Supabase
    status payment_status DEFAULT 'pending',
    approved_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own payments" ON payments FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own payments" ON payments FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Admins can manage all payments" ON payments FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- 4. Tabel Documents (Persyaratan)
CREATE TABLE documents (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    document_type TEXT NOT NULL, -- 'ktp', 'kk', 'akta', 'ijazah', dll.
    file_url TEXT NOT NULL,
    status document_status DEFAULT 'pending',
    uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own docs" ON documents FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own docs" ON documents FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own docs" ON documents FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Admins can manage all docs" ON documents FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- 5. Tabel Materials (Materi Belajar)
CREATE TABLE materials (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    duration_minutes INTEGER,
    video_url TEXT,
    order_index INTEGER NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE materials ENABLE ROW LEVEL SECURITY;
-- Semua pengguna terautentikasi bisa membaca materi (pembatasan akses spesifik dikelola di frontend/middleware)
CREATE POLICY "Anyone can view materials" ON materials FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Admins can manage materials" ON materials FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- 6. Tabel User Progress (Penyelesaian Materi)
CREATE TABLE user_progress (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    material_id INTEGER REFERENCES materials(id) ON DELETE CASCADE NOT NULL,
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE(user_id, material_id)
);

ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own progress" ON user_progress FOR ALL USING (auth.uid() = user_id);

-- 7. Tabel Questions (Soal Test)
CREATE TABLE questions (
    id SERIAL PRIMARY KEY,
    material_id INTEGER REFERENCES materials(id) ON DELETE CASCADE NOT NULL,
    text TEXT NOT NULL
);

ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view questions" ON questions FOR SELECT USING (auth.role() = 'authenticated');

-- 8. Tabel Options (Pilihan Ganda)
CREATE TABLE options (
    id SERIAL PRIMARY KEY,
    question_id INTEGER REFERENCES questions(id) ON DELETE CASCADE NOT NULL,
    text TEXT NOT NULL,
    is_correct BOOLEAN NOT NULL DEFAULT false
);

ALTER TABLE options ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view options" ON options FOR SELECT USING (auth.role() = 'authenticated');

-- 9. Tabel User Test Results
CREATE TABLE user_test_results (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    material_id INTEGER REFERENCES materials(id) ON DELETE CASCADE NOT NULL,
    score DECIMAL NOT NULL,
    is_passed BOOLEAN NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE user_test_results ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own test results" ON user_test_results FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own test results" ON user_test_results FOR INSERT WITH CHECK (auth.uid() = user_id);

-- 10. Fungsi Trigger untuk otomatis membuat profil saat user registrasi di auth.users
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, role, is_active)
  VALUES (
      new.id, 
      new.raw_user_meta_data->>'full_name', 
      new.email, 
      'user', 
      false -- secara default false, butuh admin approve
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
