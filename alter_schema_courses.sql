-- 1. Buat tabel courses
CREATE TABLE courses (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    price DECIMAL NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view courses" ON courses FOR SELECT USING (true);
CREATE POLICY "Admins can manage courses" ON courses FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);

-- 2. Tambahkan kolom course_id ke profiles
ALTER TABLE profiles ADD COLUMN course_id INTEGER REFERENCES courses(id);

-- 3. Tambahkan kolom course_id ke materials
ALTER TABLE materials ADD COLUMN course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE;

-- 4. Tambahkan kolom course_id ke payments
ALTER TABLE payments ADD COLUMN course_id INTEGER REFERENCES courses(id);

-- 5. Ubah fungsi handle_new_user agar menangkap course_id dari raw_user_meta_data
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, role, is_active, course_id)
  VALUES (
      new.id, 
      new.raw_user_meta_data->>'full_name', 
      new.email, 
      'user', 
      false,
      NULLIF(new.raw_user_meta_data->>'course_id', '')::INTEGER
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 6. (Opsional) Masukkan beberapa data dummy untuk courses agar bisa langsung dicoba
INSERT INTO courses (title, description, price) VALUES 
('Persiapan Karir Internasional', 'Pelatihan bahasa dan budaya untuk bekerja di luar negeri.', 1500000),
('Web Development Bootcamp', 'Belajar coding dari nol hingga menjadi Fullstack Developer.', 2000000),
('Bahasa Jepang N4 & N5', 'Persiapan sertifikasi bahasa Jepang dasar.', 1200000);
