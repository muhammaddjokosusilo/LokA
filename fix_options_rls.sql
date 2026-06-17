-- Berikan akses lengkap (INSERT, UPDATE, DELETE) pada tabel options untuk Admin
CREATE POLICY "Admins can manage options" 
ON options 
FOR ALL 
USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
);
