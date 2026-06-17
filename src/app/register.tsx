import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { router } from 'expo-router';
import { supabase } from '../lib/supabase';

type Course = {
  id: number;
  title: string;
  price: number;
};

export default function RegisterScreen() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCourseId, setSelectedCourseId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    const { data, error } = await supabase.from('courses').select('*').order('id');
    if (error) {
      if (Platform.OS === 'web') alert(`Gagal memuat course: ${error.message}`); 
      else Alert.alert('Error', `Gagal memuat course: ${error.message}`);
      return;
    }
    if (data) {
      setCourses(data);
      if (data.length > 0) setSelectedCourseId(data[0].id);
    }
  };

  const handleRegister = async () => {
    if (!fullName || !email || !password || !selectedCourseId) {
      const msg = 'Harap isi semua kolom pendaftaran dan pilih course.';
      if (Platform.OS === 'web') alert(msg); else Alert.alert('Error', msg);
      return;
    }

    if (password !== confirmPassword) {
      const msg = 'Password tidak cocok!';
      if (Platform.OS === 'web') alert(msg); else Alert.alert('Error', msg);
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            course_id: selectedCourseId.toString()
          }
        }
      });

      if (error) {
        if (Platform.OS === 'web') alert(`Gagal mendaftar: ${error.message}`);
        else Alert.alert('Gagal', error.message);
        setLoading(false);
        return;
      }

      router.push({ pathname: '/checkout', params: { courseId: selectedCourseId.toString() } });
    } catch (err: any) {
      if (Platform.OS === 'web') alert(`Terjadi kesalahan: ${err.message}`);
      else Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.card}>
          <Text style={styles.title}>Daftar Akun Baru</Text>
          <Text style={styles.subtitle}>Mulai perjalanan karir global Anda bersama LokA.</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Nama Lengkap</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Masukkan nama lengkap" 
              value={fullName}
              onChangeText={setFullName}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Masukkan email" 
              keyboardType="email-address" 
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Password</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Buat password" 
              secureTextEntry 
              value={password}
              onChangeText={setPassword}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Konfirmasi Password</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Ulangi password" 
              secureTextEntry 
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Pilih Program Course</Text>
            <View style={styles.pickerContainer}>
              {courses.map(course => (
                <TouchableOpacity 
                  key={course.id}
                  style={[styles.pickerButton, selectedCourseId === course.id && styles.pickerButtonActive]}
                  onPress={() => setSelectedCourseId(course.id)}
                >
                  <Text style={[styles.pickerText, selectedCourseId === course.id && styles.pickerTextActive]}>
                    {course.title} (Rp {course.price.toLocaleString('id-ID')})
                  </Text>
                </TouchableOpacity>
              ))}
              {courses.length === 0 && <Text style={{ color: '#888', fontStyle: 'italic' }}>Memuat pilihan course...</Text>}
            </View>
          </View>

          <TouchableOpacity style={styles.registerBtn} onPress={handleRegister} disabled={loading}>
            <Text style={styles.registerBtnText}>{loading ? 'Memproses...' : 'Daftar & Lanjut Pembayaran'}</Text>
          </TouchableOpacity>

          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Sudah punya akun? </Text>
            <TouchableOpacity onPress={() => router.push('/login')}>
              <Text style={styles.loginLink}>Masuk di sini</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    paddingVertical: 40,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#FFF',
    padding: 30,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2A1711',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
    marginBottom: 30,
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#333',
    backgroundColor: '#FAFAFA',
  },
  pickerContainer: { marginTop: 8 },
  pickerButton: { borderWidth: 1, borderColor: '#CBD5E1', padding: 14, borderRadius: 8, backgroundColor: '#FFF', marginBottom: 8 },
  pickerButtonActive: { borderColor: '#8B4513', backgroundColor: '#FFF8F0' },
  pickerText: { color: '#475569', fontSize: 14 },
  pickerTextActive: { color: '#8B4513', fontWeight: 'bold' },
  registerBtn: {
    backgroundColor: '#8B4513',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  registerBtnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  loginText: {
    color: '#555',
    fontSize: 14,
  },
  loginLink: {
    color: '#8B4513',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
