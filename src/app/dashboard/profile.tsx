import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Platform, Alert, ActivityIndicator } from 'react-native';
<<<<<<< HEAD
=======
import { router } from 'expo-router';
>>>>>>> ef5f88b (first commit)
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

<<<<<<< HEAD
=======
  const handleSignOut = () => {
    const processSignOut = async () => {
      await supabase.auth.signOut();
      router.replace('/');
    };

    if (Platform.OS === 'web') {
      if (confirm('Apakah Anda yakin ingin keluar dari akun?')) {
        processSignOut();
      }
    } else {
      Alert.alert(
        'Konfirmasi Keluar',
        'Apakah Anda yakin ingin keluar dari akun?',
        [
          { text: 'Batal', style: 'cancel' },
          { text: 'Keluar', onPress: processSignOut, style: 'destructive' }
        ]
      );
    }
  };

>>>>>>> ef5f88b (first commit)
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

<<<<<<< HEAD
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
=======
      {/* Profile Header Card */}
      <View style={styles.profileHeaderCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {profile?.full_name 
              ? profile.full_name.split(' ').map((n: string) => n[0]).slice(0, 2).join('').toUpperCase() 
              : '👤'}
          </Text>
        </View>
        <Text style={styles.profileName}>{profile?.full_name ?? '-'}</Text>
        <Text style={styles.profileEmail}>{userEmail || '-'}</Text>
      </View>

      {/* Account Info Card */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Detail Akun</Text>
        
>>>>>>> ef5f88b (first commit)
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>No. Telepon</Text>
          <Text style={styles.infoValue}>{profile?.phone_number ?? '-'}</Text>
        </View>
<<<<<<< HEAD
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
=======
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Program</Text>
          <Text style={styles.infoValue}>{courseName ?? '-'}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Keanggotaan</Text>
          <View style={[styles.statusBadge, profile?.is_active ? styles.statusBadgeActive : styles.statusBadgeInactive]}>
            <Text style={[styles.statusBadgeText, profile?.is_active ? styles.statusBadgeTextActive : styles.statusBadgeTextInactive]}>
              {profile?.is_active ? 'Aktif' : 'Tidak Aktif'}
            </Text>
          </View>
        </View>

        {profile?.is_active && profile.subscription_end_date && (
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Masa Berlaku</Text>
            <Text style={styles.infoValue}>{formatDate(profile.subscription_end_date)}</Text>
          </View>
        )}
      </View>

      {/* Change Password Card */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Ubah Kata Sandi</Text>
        <Text style={styles.desc}>
          Demi keamanan, harap ubah kata sandi default Anda secara berkala.
>>>>>>> ef5f88b (first commit)
        </Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Kata Sandi Baru</Text>
          <TextInput
            style={styles.input}
<<<<<<< HEAD
            placeholder="Buat kata sandi baru (min. 6 karakter)"
            secureTextEntry
            value={newPassword}
            onChangeText={setNewPassword}
=======
            placeholder="Minimal 6 karakter"
            secureTextEntry
            value={newPassword}
            onChangeText={setNewPassword}
            placeholderTextColor="#94A3B8"
>>>>>>> ef5f88b (first commit)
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
<<<<<<< HEAD
=======
            placeholderTextColor="#94A3B8"
>>>>>>> ef5f88b (first commit)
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

<<<<<<< HEAD
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Lupa Kata Sandi?</Text>
        <Text style={styles.desc}>
          Jika Anda lupa kata sandi, kami akan mengirimkan link reset ke email Anda ({userEmail || '-'}).
=======
      {/* Reset options */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Lupa Kata Sandi?</Text>
        <Text style={styles.desc}>
          Kami akan mengirimkan link reset kata sandi ke alamat email Anda.
>>>>>>> ef5f88b (first commit)
        </Text>
        <TouchableOpacity
          style={[styles.resetBtn, resettingPassword && { opacity: 0.7 }]}
          onPress={handleResetPassword}
          disabled={resettingPassword}
        >
<<<<<<< HEAD
          <Text style={styles.resetBtnText}>{resettingPassword ? 'Mengirim...' : 'Kirim Link Reset Password'}</Text>
        </TouchableOpacity>
      </View>
=======
          <Text style={styles.resetBtnText}>{resettingPassword ? 'Mengirim...' : 'Kirim Link Reset'}</Text>
        </TouchableOpacity>
      </View>

      {/* Sign Out Button */}
      <TouchableOpacity style={styles.signOutBtn} onPress={handleSignOut}>
        <Text style={styles.signOutBtnText}>Keluar dari Akun</Text>
      </TouchableOpacity>
>>>>>>> ef5f88b (first commit)
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
<<<<<<< HEAD
    backgroundColor: '#F5F7FA',
  },
  contentContainer: {
    padding: 24,
    paddingBottom: 100,
=======
    backgroundColor: '#F8FAFC',
  },
  contentContainer: {
    padding: 24,
    paddingBottom: 120,
>>>>>>> ef5f88b (first commit)
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2A1711',
    marginBottom: 24,
  },
<<<<<<< HEAD
=======
  profileHeaderCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 24,
    marginBottom: 24,
    alignItems: 'center',
    shadowColor: '#8B4513',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFF8F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#8B4513',
  },
  avatarText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#8B4513',
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 4,
    textAlign: 'center',
  },
  profileEmail: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
  },
>>>>>>> ef5f88b (first commit)
  card: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 24,
    marginBottom: 24,
<<<<<<< HEAD
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
=======
    shadowColor: '#8B4513',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
>>>>>>> ef5f88b (first commit)
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
<<<<<<< HEAD
    color: '#333',
=======
    color: '#2A1711',
>>>>>>> ef5f88b (first commit)
    marginBottom: 16,
  },
  desc: {
    fontSize: 14,
<<<<<<< HEAD
    color: '#666',
=======
    color: '#64748B',
>>>>>>> ef5f88b (first commit)
    marginBottom: 20,
    lineHeight: 22,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
<<<<<<< HEAD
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
=======
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  infoLabel: {
    fontSize: 14,
    color: '#64748B',
    width: 100,
  },
  infoValue: {
    fontSize: 14,
    color: '#0F172A',
    fontWeight: '600',
    flex: 1,
    textAlign: 'right',
  },
  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  statusBadgeActive: {
    backgroundColor: '#DCFCE7',
  },
  statusBadgeInactive: {
    backgroundColor: '#FEE2E2',
  },
  statusBadgeText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  statusBadgeTextActive: {
    color: '#166534',
  },
  statusBadgeTextInactive: {
    color: '#991B1B',
>>>>>>> ef5f88b (first commit)
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
<<<<<<< HEAD
    color: '#555',
=======
    color: '#475569',
>>>>>>> ef5f88b (first commit)
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
<<<<<<< HEAD
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    color: '#333',
    backgroundColor: '#FAFAFA',
=======
    borderColor: '#E2E8F0',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    color: '#0F172A',
    backgroundColor: '#F8FAFC',
>>>>>>> ef5f88b (first commit)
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
<<<<<<< HEAD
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
=======
    borderWidth: 1.5,
    borderColor: '#8B4513',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: '#FFF',
  },
  resetBtnText: {
    color: '#8B4513',
    fontWeight: 'bold',
    fontSize: 15,
  },
  signOutBtn: {
    borderWidth: 2,
    borderColor: '#DC2626',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 24,
    backgroundColor: '#FFF',
  },
  signOutBtnText: {
    color: '#DC2626',
    fontSize: 16,
    fontWeight: 'bold',
  },
>>>>>>> ef5f88b (first commit)
});
