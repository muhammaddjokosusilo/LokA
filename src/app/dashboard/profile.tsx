import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Platform, Alert, ActivityIndicator } from 'react-native';
import { supabase } from '../../lib/supabase';

type ProfileData = {
  full_name: string | null;
  email: string | null;
  phone_number: string | null;
  is_active: boolean;
  subscription_end_date: string | null;
  course_id: number | null;
};

export default function ProfileScreen() {
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [savingPassword, setSavingPassword] = useState(false);
  const [resettingPassword, setResettingPassword] = useState(false);

  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [userEmail, setUserEmail] = useState('');
  const [courseName, setCourseName] = useState<string | null>(null);

  const showAlert = (title: string, msg: string) => {
    if (Platform.OS === 'web') alert(msg);
    else Alert.alert(title, msg);
  };

  useEffect(() => {
    fetchProfileData();
  }, []);

  const fetchProfileData = async () => {
    try {
      setLoadingProfile(true);

      const { data: authData, error: authError } = await supabase.auth.getUser();
      if (authError || !authData.user) {
        showAlert('Error', authError?.message ?? 'Tidak dapat mengambil data user.');
        setLoadingProfile(false);
        return;
      }

      const user = authData.user;
      setUserEmail(user.email ?? '');

      const { data: profileRow, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (profileError) {
        showAlert('Error', `Gagal memuat profil: ${profileError.message}`);
        setLoadingProfile(false);
        return;
      }

      if (!profileRow) {
        showAlert('Error', 'Data profil tidak ditemukan.');
        setLoadingProfile(false);
        return;
      }

      setProfile(profileRow as ProfileData);

      // Fetch course name if course_id exists
      if (profileRow.course_id) {
        const { data: courseData, error: courseError } = await supabase
          .from('courses')
          .select('title')
          .eq('id', profileRow.course_id)
          .single();

        if (courseError) {
          console.warn('Gagal memuat nama course:', courseError.message);
        } else if (courseData) {
          setCourseName(courseData.title);
        }
      }
    } catch (err: any) {
      showAlert('Error', err.message ?? 'Terjadi kesalahan saat memuat profil.');
    } finally {
      setLoadingProfile(false);
    }
  };

  const handleChangePassword = async () => {
    if (!newPassword || !confirmNewPassword) {
      showAlert('Error', 'Harap isi kata sandi baru dan konfirmasi.');
      return;
    }
    if (newPassword.length < 6) {
      showAlert('Error', 'Kata sandi baru minimal 6 karakter.');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      showAlert('Error', 'Kata sandi baru dan konfirmasi tidak cocok.');
      return;
    }

    try {
      setSavingPassword(true);
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) {
        showAlert('Gagal', `Gagal mengubah kata sandi: ${error.message}`);
      } else {
        showAlert('Berhasil', 'Kata sandi berhasil diubah.');
        setNewPassword('');
        setConfirmNewPassword('');
      }
    } catch (err: any) {
      showAlert('Error', err.message ?? 'Terjadi kesalahan.');
    } finally {
      setSavingPassword(false);
    }
  };

  const handleResetPassword = async () => {
    const email = userEmail;
    if (!email) {
      showAlert('Error', 'Email tidak ditemukan. Silakan login ulang.');
      return;
    }

    try {
      setResettingPassword(true);
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      if (error) {
        showAlert('Gagal', `Gagal mengirim email reset: ${error.message}`);
      } else {
        showAlert('Berhasil', `Link reset kata sandi telah dikirim ke ${email}. Silakan cek inbox Anda.`);
      }
    } catch (err: any) {
      showAlert('Error', err.message ?? 'Terjadi kesalahan.');
    } finally {
      setResettingPassword(false);
    }
  };

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return '-';
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  if (loadingProfile) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#8B4513" />
        <Text style={{ marginTop: 12, color: '#666' }}>Memuat profil...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.pageTitle}>Profil & Pengaturan</Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Informasi Pribadi</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Nama Lengkap</Text>
          <Text style={styles.infoValue}>{profile?.full_name ?? '-'}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Email</Text>
          <Text style={styles.infoValue}>{userEmail || '-'}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>No. Telepon</Text>
          <Text style={styles.infoValue}>{profile?.phone_number ?? '-'}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Program Course</Text>
          <Text style={styles.infoValue}>{courseName ?? '-'}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Status Keanggotaan</Text>
          {profile?.is_active ? (
            <Text style={styles.infoValueSuccess}>
              Aktif{profile.subscription_end_date ? ` (Hingga ${formatDate(profile.subscription_end_date)})` : ''}
            </Text>
          ) : (
            <Text style={styles.infoValueDanger}>Tidak Aktif</Text>
          )}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Ubah Kata Sandi</Text>
        <Text style={styles.desc}>
          Anda dapat mengubah kata sandi default (yang dikirimkan oleh admin) dengan kata sandi baru yang lebih aman dan mudah diingat.
        </Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Kata Sandi Baru</Text>
          <TextInput
            style={styles.input}
            placeholder="Buat kata sandi baru (min. 6 karakter)"
            secureTextEntry
            value={newPassword}
            onChangeText={setNewPassword}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Konfirmasi Kata Sandi Baru</Text>
          <TextInput
            style={styles.input}
            placeholder="Ulangi kata sandi baru"
            secureTextEntry
            value={confirmNewPassword}
            onChangeText={setConfirmNewPassword}
          />
        </View>

        <TouchableOpacity
          style={[styles.saveBtn, savingPassword && { opacity: 0.7 }]}
          onPress={handleChangePassword}
          disabled={savingPassword}
        >
          <Text style={styles.saveBtnText}>{savingPassword ? 'Menyimpan...' : 'Simpan Kata Sandi'}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Lupa Kata Sandi?</Text>
        <Text style={styles.desc}>
          Jika Anda lupa kata sandi, kami akan mengirimkan link reset ke email Anda ({userEmail || '-'}).
        </Text>
        <TouchableOpacity
          style={[styles.resetBtn, resettingPassword && { opacity: 0.7 }]}
          onPress={handleResetPassword}
          disabled={resettingPassword}
        >
          <Text style={styles.resetBtnText}>{resettingPassword ? 'Mengirim...' : 'Kirim Link Reset Password'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  contentContainer: {
    padding: 24,
    paddingBottom: 100,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2A1711',
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  desc: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
    lineHeight: 22,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
  },
  infoValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
  },
  infoValueSuccess: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  infoValueDanger: {
    fontSize: 14,
    color: '#E53935',
    fontWeight: 'bold',
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#555',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    color: '#333',
    backgroundColor: '#FAFAFA',
  },
  saveBtn: {
    backgroundColor: '#8B4513',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  saveBtnText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  resetBtn: {
    backgroundColor: '#D2691E',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  resetBtnText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
