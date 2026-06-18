import React, { useState, useEffect } from 'react';
<<<<<<< HEAD
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform, Alert, ActivityIndicator } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import * as DocumentPicker from 'expo-document-picker';
=======
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform, Alert, ActivityIndicator, Image } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import * as DocumentPicker from 'expo-document-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
>>>>>>> ef5f88b (first commit)
import { supabase } from '../lib/supabase';

type Course = {
  id: number;
  title: string;
  price: number;
};

export default function CheckoutScreen() {
  const { courseId } = useLocalSearchParams();
  const [selectedMethod, setSelectedMethod] = useState('');
  const [proofUploaded, setProofUploaded] = useState(false);
  const [proofUrl, setProofUrl] = useState<string | null>(null);
  const [proofFileName, setProofFileName] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [course, setCourse] = useState<Course | null>(null);

  // Safely parse courseId — useLocalSearchParams can return string | string[]
  const parsedCourseId = Array.isArray(courseId)
    ? parseInt(courseId[0], 10)
    : courseId
      ? parseInt(courseId, 10)
      : NaN;

  useEffect(() => {
    const init = async () => {
      const { data: authData, error: authError } = await supabase.auth.getUser();
      if (authError || !authData?.user) {
        const msg = 'Sesi login tidak ditemukan. Silakan login kembali.';
        if (Platform.OS === 'web') alert(msg); else Alert.alert('Error', msg);
        return;
      }
      setUserId(authData.user.id);

<<<<<<< HEAD
=======
      // Check for pending payment
      const { data: pendingPayment } = await supabase
        .from('payments')
        .select('*')
        .eq('user_id', authData.user.id)
        .eq('status', 'pending')
        .maybeSingle();

      if (pendingPayment) {
        setIsSubmitted(true);
        // Clear stored input states since payment is submitted
        await AsyncStorage.multiRemove(['selectedMethod', 'proofUrl', 'proofFileName', 'proofUploaded']);
      } else {
        // Load input states from AsyncStorage
        try {
          const storedMethod = await AsyncStorage.getItem('selectedMethod');
          const storedProofUrl = await AsyncStorage.getItem('proofUrl');
          const storedFileName = await AsyncStorage.getItem('proofFileName');
          const storedUploaded = await AsyncStorage.getItem('proofUploaded');

          if (storedMethod) setSelectedMethod(storedMethod);
          if (storedProofUrl) setProofUrl(storedProofUrl);
          if (storedFileName) setProofFileName(storedFileName);
          if (storedUploaded === 'true') setProofUploaded(true);
        } catch (e) {
          console.warn('Gagal memuat state dari AsyncStorage:', e);
        }
      }

>>>>>>> ef5f88b (first commit)
      if (!isNaN(parsedCourseId)) {
        fetchCourse(parsedCourseId);
      } else {
        // Fallback: ambil course dari profile user jika login tanpa register ulang
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('course_id')
          .eq('id', authData.user.id)
          .single();

        if (profileError) {
          const msg = `Gagal memuat profil: ${profileError.message}`;
          if (Platform.OS === 'web') alert(msg); else Alert.alert('Error', msg);
          return;
        }
        if (profile?.course_id) {
          fetchCourse(profile.course_id);
        }
      }
    };

    init();
  }, [parsedCourseId]);

<<<<<<< HEAD
=======
  // Auto-save checkout input states to AsyncStorage
  useEffect(() => {
    if (userId) {
      AsyncStorage.setItem('selectedMethod', selectedMethod || '');
    }
  }, [selectedMethod, userId]);

  useEffect(() => {
    if (userId) {
      AsyncStorage.setItem('proofUrl', proofUrl || '');
      AsyncStorage.setItem('proofFileName', proofFileName || '');
      AsyncStorage.setItem('proofUploaded', proofUploaded ? 'true' : 'false');
    }
  }, [proofUrl, proofFileName, proofUploaded, userId]);

>>>>>>> ef5f88b (first commit)
  const fetchCourse = async (id: number) => {
    const { data, error } = await supabase.from('courses').select('*').eq('id', id).single();
    if (error) {
      const msg = `Gagal memuat data course: ${error.message}`;
      if (Platform.OS === 'web') alert(msg); else Alert.alert('Error', msg);
      return;
    }
    if (data) setCourse(data);
  };

<<<<<<< HEAD
=======
  const handleSignOut = () => {
    const processSignOut = async () => {
      await AsyncStorage.multiRemove(['selectedMethod', 'proofUrl', 'proofFileName', 'proofUploaded']);
      await supabase.auth.signOut();
      router.replace('/login');
    };

    if (Platform.OS === 'web') {
      if (confirm('Apakah Anda yakin ingin keluar?')) {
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

  const handleCancel = () => {
    const processCancel = async () => {
      await AsyncStorage.multiRemove(['selectedMethod', 'proofUrl', 'proofFileName', 'proofUploaded']);
      await supabase.auth.signOut();
      router.replace('/');
    };

    if (Platform.OS === 'web') {
      if (confirm('Apakah Anda yakin ingin membatalkan transaksi?')) {
        processCancel();
      }
    } else {
      Alert.alert(
        'Konfirmasi Batal',
        'Apakah Anda yakin ingin membatalkan pendaftaran dan pembayaran?',
        [
          { text: 'Tidak', style: 'cancel' },
          { text: 'Ya, Batal', onPress: processCancel, style: 'destructive' }
        ]
      );
    }
  };

  const handleDownloadQRIS = () => {
    const msg = 'QRIS telah berhasil disimpan ke galeri Anda. Silakan selesaikan pembayaran di aplikasi perbankan/e-wallet Anda. Form input ini akan otomatis tersimpan saat Anda kembali.';
    if (Platform.OS === 'web') alert(msg);
    else Alert.alert('Unduh Berhasil', msg);
  };

  const renderPaymentDetails = () => {
    if (selectedMethod === 'Bank Transfer') {
      return (
        <View style={styles.detailBox}>
          <Text style={styles.detailText}>Silakan transfer ke salah satu rekening berikut:</Text>
          <View style={styles.bankInfoRow}>
            <Text style={styles.bankLabel}>Bank BNI</Text>
            <Text style={styles.bankValue}>0000023</Text>
          </View>
          <View style={styles.bankInfoRow}>
            <Text style={styles.bankLabel}>Bank BRI</Text>
            <Text style={styles.bankValue}>3842342</Text>
          </View>
          <Text style={styles.detailHolderName}>a.n. LPK LokA Indonesia</Text>
        </View>
      );
    }
    if (selectedMethod === 'DANA') {
      return (
        <View style={styles.detailBox}>
          <Text style={styles.detailText}>Silakan transfer ke nomor e-wallet DANA berikut:</Text>
          <View style={styles.bankInfoRow}>
            <Text style={styles.bankLabel}>Nomor DANA</Text>
            <Text style={styles.bankValue}>08987654</Text>
          </View>
          <Text style={styles.detailHolderName}>a.n. LPK LokA Indonesia</Text>
        </View>
      );
    }
    if (selectedMethod === 'QRIS') {
      return (
        <View style={styles.detailBox}>
          <Text style={styles.detailText}>Silakan scan kode QRIS berikut menggunakan aplikasi e-wallet atau e-banking Anda:</Text>
          <View style={styles.qrisImageContainer}>
            <Image 
              source={require('@/assets/images/qris.png')} 
              style={styles.qrisImage} 
              resizeMode="contain" 
            />
          </View>
          <TouchableOpacity style={styles.downloadQrisBtn} onPress={handleDownloadQRIS}>
            <Text style={styles.downloadQrisText}>💾 Simpan QRIS ke Galeri</Text>
          </TouchableOpacity>
        </View>
      );
    }
    return null;
  };

>>>>>>> ef5f88b (first commit)
  const paymentMethods = [
    { id: 'Bank Transfer', name: 'Transfer Bank (BCA, Mandiri, BNI)', icon: '🏦' },
    { id: 'DANA', name: 'DANA', icon: '📱' },
    { id: 'QRIS', name: 'QRIS', icon: '🔳' },
  ];

  const handlePickProof = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['image/*', 'application/pdf'],
        copyToCacheDirectory: true,
      });

      if (result.canceled || !result.assets || result.assets.length === 0) {
        return; // User cancelled
      }

      const file = result.assets[0];

      if (!userId) {
        const msg = 'Anda harus login terlebih dahulu.';
        if (Platform.OS === 'web') alert(msg); else Alert.alert('Error', msg);
        return;
      }

      setUploading(true);

      // Read the file and upload to Supabase Storage
      const fileExt = file.name.split('.').pop() || 'jpg';
      const fileName = `${userId}_${Date.now()}.${fileExt}`;
      const filePath = `payment-proofs/${fileName}`;

      // Fetch the file as blob
      const response = await fetch(file.uri);
      const blob = await response.blob();

      // Convert blob to ArrayBuffer for Supabase upload
      const arrayBuffer = await new Response(blob).arrayBuffer();

      const { error: uploadError } = await supabase.storage
        .from('documents')
        .upload(filePath, arrayBuffer, {
          contentType: file.mimeType || 'application/octet-stream',
          upsert: true,
        });

      if (uploadError) {
        const msg = `Gagal mengunggah bukti: ${uploadError.message}`;
        if (Platform.OS === 'web') alert(msg); else Alert.alert('Upload Gagal', msg);
        setUploading(false);
        return;
      }

      // Get the public URL
      const { data: urlData } = supabase.storage
        .from('documents')
        .getPublicUrl(filePath);

      setProofUrl(urlData.publicUrl);
      setProofFileName(file.name);
      setProofUploaded(true);
      setUploading(false);
    } catch (err: any) {
      const msg = `Terjadi kesalahan saat mengunggah: ${err.message || err}`;
      if (Platform.OS === 'web') alert(msg); else Alert.alert('Error', msg);
      setUploading(false);
    }
  };

  const handleConfirm = async () => {
    if (!userId || !course) {
      const msg = 'Anda harus login dan memiliki course untuk dibayar.';
      if (Platform.OS === 'web') alert(msg); else Alert.alert('Error', msg);
      return;
    }

    if (!proofUrl) {
      const msg = 'Silakan unggah bukti pembayaran terlebih dahulu.';
      if (Platform.OS === 'web') alert(msg); else Alert.alert('Error', msg);
      return;
    }

    setLoading(true);
    const methodObj = paymentMethods.find(m => m.id === selectedMethod);

    const { error } = await supabase.from('payments').insert([{
      user_id: userId,
      course_id: course.id,
      amount: course.price,
      payment_method: methodObj?.name || selectedMethod,
      proof_url: proofUrl,
      status: 'pending'
    }]);

    if (error) {
      if (Platform.OS === 'web') alert(`Gagal: ${error.message}`);
      else Alert.alert('Error', error.message);
    } else {
<<<<<<< HEAD
=======
      await AsyncStorage.multiRemove(['selectedMethod', 'proofUrl', 'proofFileName', 'proofUploaded']);
>>>>>>> ef5f88b (first commit)
      setIsSubmitted(true);
    }
    setLoading(false);
  };

  if (isSubmitted) {
    return (
      <View style={styles.container}>
        <View style={styles.successCard}>
          <Text style={styles.successIcon}>✅</Text>
          <Text style={styles.title}>Pembayaran Berhasil Dikirim!</Text>
          <Text style={styles.subtitle}>
<<<<<<< HEAD
            Bukti pembayaran Anda sedang diproses oleh admin. Kredensial akun (password) akan dikirimkan ke email Anda setelah pembayaran dikonfirmasi. Anda dapat mengubah password sewaktu-waktu di pengaturan profil.
          </Text>
          <TouchableOpacity style={styles.primaryBtn} onPress={() => router.push('/')}>
            <Text style={styles.primaryBtnText}>Kembali ke Beranda</Text>
=======
            Bukti pembayaran Anda sedang diproses oleh admin. Akun Anda akan diaktifkan segera setelah pembayaran dikonfirmasi. Anda dapat keluar dari aplikasi sementara waktu.
          </Text>
          <TouchableOpacity style={styles.primaryBtn} onPress={handleSignOut}>
            <Text style={styles.primaryBtnText}>Keluar / Log Out</Text>
>>>>>>> ef5f88b (first commit)
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContainer}>
      <View style={styles.card}>
        <Text style={styles.title}>Bayar Course</Text>
        <Text style={styles.subtitle}>Selesaikan pembayaran Anda untuk mendapatkan akses ke seluruh materi selama 1 tahun.</Text>

        <View style={styles.orderSummary}>
          <Text style={styles.summaryTitle}>Ringkasan Pesanan</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryItem}>{course ? course.title : 'Akses Course LokA'} (1 Tahun)</Text>
            <Text style={styles.summaryPrice}>Rp {course ? course.price.toLocaleString('id-ID') : '...'}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.summaryTotalText}>Total Pembayaran</Text>
            <Text style={styles.summaryTotalAmount}>Rp {course ? course.price.toLocaleString('id-ID') : '...'}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Pilih Metode Pembayaran</Text>
        {paymentMethods.map(method => (
          <TouchableOpacity 
            key={method.id} 
            style={[styles.methodCard, selectedMethod === method.id && styles.methodCardActive]}
            onPress={() => setSelectedMethod(method.id)}
          >
            <Text style={styles.methodIcon}>{method.icon}</Text>
            <Text style={[styles.methodName, selectedMethod === method.id && styles.methodNameActive]}>
              {method.name}
            </Text>
          </TouchableOpacity>
        ))}

        {selectedMethod ? (
<<<<<<< HEAD
          <View style={styles.uploadSection}>
            <Text style={styles.sectionTitle}>Upload Bukti Pembayaran</Text>
            <Text style={styles.uploadDesc}>Silakan transfer ke rekening/nomor sesuai metode yang dipilih, lalu unggah bukti transfer di bawah ini.</Text>
            
            <TouchableOpacity 
              style={[styles.uploadBtn, proofUploaded && styles.uploadBtnSuccess]} 
              onPress={handlePickProof}
              disabled={uploading}
            >
              {uploading ? (
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <ActivityIndicator color="#8B4513" size="small" />
                  <Text style={styles.uploadBtnText}>Mengunggah...</Text>
                </View>
              ) : (
                <Text style={[styles.uploadBtnText, proofUploaded && styles.uploadBtnTextSuccess]}>
                  {proofUploaded ? `✅ ${proofFileName || 'Bukti Berhasil Diunggah'}` : 'Pilih File Bukti Pembayaran'}
                </Text>
              )}
            </TouchableOpacity>
=======
          <View style={styles.paymentDetailSection}>
            <Text style={styles.sectionTitle}>Informasi Rekening Tujuan</Text>
            {renderPaymentDetails()}

            <View style={styles.uploadSection}>
              <Text style={styles.sectionTitle}>Upload Bukti Pembayaran</Text>
              <Text style={styles.uploadDesc}>Silakan transfer ke rekening/nomor di atas, lalu unggah bukti transfer di bawah ini.</Text>
              
              <TouchableOpacity 
                style={[styles.uploadBtn, proofUploaded && styles.uploadBtnSuccess]} 
                onPress={handlePickProof}
                disabled={uploading}
              >
                {uploading ? (
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                    <ActivityIndicator color="#8B4513" size="small" />
                    <Text style={styles.uploadBtnText}>Mengunggah...</Text>
                  </View>
                ) : (
                  <Text style={[styles.uploadBtnText, proofUploaded && styles.uploadBtnTextSuccess]}>
                    {proofUploaded ? `✅ ${proofFileName || 'Bukti Berhasil Diunggah'}` : 'Pilih File Bukti Pembayaran'}
                  </Text>
                )}
              </TouchableOpacity>
            </View>
>>>>>>> ef5f88b (first commit)
          </View>
        ) : null}

        <TouchableOpacity 
          style={[styles.primaryBtn, (!selectedMethod || !proofUploaded || loading || uploading) && styles.primaryBtnDisabled]} 
          disabled={!selectedMethod || !proofUploaded || loading || uploading}
          onPress={handleConfirm}
        >
          <Text style={styles.primaryBtnText}>{loading ? 'Memproses...' : 'Konfirmasi Pembayaran'}</Text>
        </TouchableOpacity>
        
<<<<<<< HEAD
        <TouchableOpacity style={styles.cancelBtn} onPress={() => router.back()}>
=======
        <TouchableOpacity style={styles.cancelBtn} onPress={handleCancel}>
>>>>>>> ef5f88b (first commit)
          <Text style={styles.cancelBtnText}>Batal</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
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
    maxWidth: 600,
    backgroundColor: '#FFF',
    padding: 30,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  successCard: {
    width: '100%',
    maxWidth: 500,
    backgroundColor: '#FFF',
    padding: 40,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    alignSelf: 'center',
    marginTop: 100,
  },
  successIcon: {
    fontSize: 60,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2A1711',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#555',
    marginBottom: 30,
    textAlign: 'center',
    lineHeight: 22,
  },
  orderSummary: {
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: '#EFEFEF',
    borderRadius: 8,
    padding: 20,
    marginBottom: 30,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryItem: {
    fontSize: 15,
    color: '#555',
<<<<<<< HEAD
=======
    flex: 1,
    marginRight: 12,
>>>>>>> ef5f88b (first commit)
  },
  summaryPrice: {
    fontSize: 15,
    color: '#333',
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#EFEFEF',
    marginVertical: 12,
  },
  summaryTotalText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2A1711',
<<<<<<< HEAD
=======
    flex: 1,
    marginRight: 12,
>>>>>>> ef5f88b (first commit)
  },
  summaryTotalAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B4513',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  methodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
<<<<<<< HEAD
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
=======
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: 12,
>>>>>>> ef5f88b (first commit)
    marginBottom: 12,
    backgroundColor: '#FFF',
  },
  methodCardActive: {
    borderColor: '#8B4513',
    backgroundColor: '#FFF8F0',
  },
  methodIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  methodName: {
<<<<<<< HEAD
    fontSize: 16,
    color: '#555',
    fontWeight: '500',
=======
    fontSize: 15,
    color: '#475569',
    fontWeight: '500',
    flex: 1,
>>>>>>> ef5f88b (first commit)
  },
  methodNameActive: {
    color: '#8B4513',
    fontWeight: 'bold',
  },
<<<<<<< HEAD
  uploadSection: {
    marginTop: 20,
=======
  paymentDetailSection: {
    marginTop: 20,
    marginBottom: 20,
  },
  detailBox: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
  },
  detailText: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
    marginBottom: 16,
  },
  bankInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  bankLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
  },
  bankValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  detailHolderName: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 12,
    textAlign: 'center',
    fontWeight: '500',
  },
  qrisImageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  qrisImage: {
    width: 200,
    height: 200,
  },
  downloadQrisBtn: {
    backgroundColor: '#E2E8F0',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  downloadQrisText: {
    color: '#475569',
    fontWeight: 'bold',
    fontSize: 14,
  },
  uploadSection: {
    marginTop: 8,
>>>>>>> ef5f88b (first commit)
    marginBottom: 30,
    padding: 20,
    backgroundColor: '#FAFAFA',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  uploadDesc: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
    lineHeight: 20,
  },
  uploadBtn: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#8B4513',
    padding: 20,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: '#FFF',
  },
  uploadBtnSuccess: {
    borderColor: '#4CAF50',
    backgroundColor: '#E8F5E9',
    borderStyle: 'solid',
  },
  uploadBtnText: {
    color: '#8B4513',
    fontWeight: '600',
    fontSize: 15,
  },
  uploadBtnTextSuccess: {
    color: '#4CAF50',
  },
  primaryBtn: {
    backgroundColor: '#8B4513',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryBtnDisabled: {
    backgroundColor: '#CCC',
  },
  primaryBtnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cancelBtn: {
    padding: 16,
    alignItems: 'center',
  },
  cancelBtnText: {
    color: '#555',
    fontSize: 15,
    fontWeight: '600',
  },
});
