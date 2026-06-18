import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Alert, Linking } from 'react-native';
import { supabase } from '../../lib/supabase';

type Payment = {
  id: string;
  user_id: string;
  amount: number;
  payment_method: string;
  status: string;
  proof_url: string;
  created_at: string;
  profiles: {
    full_name: string;
    email: string;
  };
};

export default function AdminPayments() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('payments')
      .select('*, profiles(full_name, email)')
      .order('created_at', { ascending: false });

    if (error) {
      if (Platform.OS === 'web') alert(`Gagal memuat pembayaran: ${error.message}`);
      else Alert.alert('Error', `Gagal memuat pembayaran: ${error.message}`);
    } else if (data) {
      setPayments(data as any);
    }
    setLoading(false);
  };

  const handleApprove = async (paymentId: string, userId: string) => {
    const nextYear = new Date();
    nextYear.setFullYear(nextYear.getFullYear() + 1);

    const action = async () => {
      // 1. Update status payment menjadi approved
      await supabase.from('payments').update({ status: 'approved' }).eq('id', paymentId);
      
      // 2. Update status profil menjadi aktif dan perpanjang 1 tahun
      await supabase.from('profiles').update({ 
        is_active: true, 
        subscription_end_date: nextYear.toISOString() 
      }).eq('id', userId);

      if (Platform.OS === 'web') alert('Pembayaran disetujui! Siswa kini dapat mengakses materi.');
      fetchPayments();
    };

    if (Platform.OS === 'web') {
      if (window.confirm('Setujui pembayaran ini dan aktifkan akun siswa?')) action();
    } else {
      Alert.alert('Konfirmasi', 'Setujui pembayaran ini dan aktifkan akun siswa?', [
        { text: 'Batal', style: 'cancel' },
        { text: 'Setujui', onPress: action }
      ]);
    }
  };

  const handleReject = async (paymentId: string) => {
    const action = async () => {
      await supabase.from('payments').update({ status: 'rejected' }).eq('id', paymentId);
      fetchPayments();
    };

    if (Platform.OS === 'web') {
      if (window.confirm('Tolak pembayaran ini?')) action();
    } else {
      Alert.alert('Tolak Pembayaran', 'Yakin ingin menolak?', [
        { text: 'Batal', style: 'cancel' },
        { text: 'Tolak', style: 'destructive', onPress: action }
      ]);
    }
  };

<<<<<<< HEAD
=======
  const openDocument = (url: string) => {
    if (!url) return;
    
    let targetUrl = url;
    // Jika file berupa PDF, lapisi dengan Google Docs Viewer untuk kompabilitas Android/iOS
    if (url.toLowerCase().endsWith('.pdf') || url.toLowerCase().includes('.pdf?') || url.toLowerCase().includes('/pdf')) {
      targetUrl = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(url)}`;
    }
    
    Linking.openURL(targetUrl).catch(e => {
       if (Platform.OS === 'web') alert('Tidak dapat membuka bukti transfer');
       else Alert.alert('Error', 'Tidak dapat membuka bukti transfer');
    });
  };

>>>>>>> ef5f88b (first commit)
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.pageTitle}>Verifikasi Pembayaran</Text>
      <Text style={styles.pageSubtitle}>Setujui pembayaran untuk mengaktifkan akun pengguna selama 1 tahun.</Text>

      <View style={styles.card}>
        {loading ? (
          <Text style={{ textAlign: 'center', padding: 20, color: '#64748B' }}>Memuat data...</Text>
        ) : payments.length === 0 ? (
          <Text style={{ textAlign: 'center', padding: 20, color: '#64748B' }}>Belum ada data pembayaran.</Text>
        ) : (
          payments.map(payment => (
            <View key={payment.id} style={styles.paymentItem}>
              <View style={styles.paymentInfo}>
                <View style={styles.headerRow}>
                  <Text style={styles.userName}>{payment.profiles?.full_name || 'User Terhapus'}</Text>
                  <Text style={[
                    styles.statusBadge, 
                    payment.status === 'approved' ? styles.statusApproved : 
                    payment.status === 'rejected' ? styles.statusRejected : styles.statusPending
                  ]}>
                    {payment.status.toUpperCase()}
                  </Text>
                </View>
                <Text style={styles.userDetail}>{payment.profiles?.email || '-'}</Text>
                <View style={styles.detailsRow}>
                  <Text style={styles.detailTag}>{payment.payment_method}</Text>
                  <Text style={styles.detailTag}>Rp {payment.amount.toLocaleString('id-ID')}</Text>
                  <Text style={styles.detailTag}>{new Date(payment.created_at).toLocaleDateString('id-ID')}</Text>
                </View>
                
<<<<<<< HEAD
                <TouchableOpacity style={styles.viewProofBtn} onPress={() => payment.proof_url && Linking.openURL(payment.proof_url)}>
=======
                <TouchableOpacity style={styles.viewProofBtn} onPress={() => payment.proof_url && openDocument(payment.proof_url)}>
>>>>>>> ef5f88b (first commit)
                  <Text style={styles.viewProofText}>📄 Lihat Bukti Transfer</Text>
                </TouchableOpacity>
              </View>

              {payment.status === 'pending' && (
                <View style={styles.actionButtons}>
                  <TouchableOpacity style={styles.approveBtn} onPress={() => handleApprove(payment.id, payment.user_id)}>
                    <Text style={styles.approveBtnText}>✓ Setujui</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.rejectBtn} onPress={() => handleReject(payment.id)}>
                    <Text style={styles.rejectBtnText}>✕ Tolak</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F2F5' },
  contentContainer: { padding: 24, paddingBottom: 100 },
  pageTitle: { fontSize: 24, fontWeight: 'bold', color: '#1E293B', marginBottom: 8 },
  pageSubtitle: { fontSize: 14, color: '#64748B', marginBottom: 24 },
  card: { backgroundColor: '#FFF', borderRadius: 12, elevation: 2, padding: 20 },
  paymentItem: { flexDirection: Platform.OS === 'web' ? 'row' : 'column', justifyContent: 'space-between', paddingVertical: 20, borderBottomWidth: 1, borderBottomColor: '#F1F5F9', gap: 16 },
  paymentInfo: { flex: 1 },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 12 },
  userName: { fontSize: 16, fontWeight: 'bold', color: '#1E293B' },
  statusBadge: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 20, fontSize: 11, fontWeight: 'bold' },
  statusPending: { backgroundColor: '#FEF3C7', color: '#92400E' },
  statusApproved: { backgroundColor: '#DCFCE7', color: '#166534' },
  statusRejected: { backgroundColor: '#FEE2E2', color: '#991B1B' },
  userDetail: { fontSize: 14, color: '#64748B', marginBottom: 12 },
  detailsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  detailTag: { backgroundColor: '#F1F5F9', color: '#475569', paddingVertical: 4, paddingHorizontal: 8, borderRadius: 4, fontSize: 12 },
  viewProofBtn: { alignSelf: 'flex-start' },
  viewProofText: { color: '#2563EB', fontSize: 14, fontWeight: '500' },
  actionButtons: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  approveBtn: { backgroundColor: '#10B981', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 6 },
  approveBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },
  rejectBtn: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#EF4444', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 6 },
  rejectBtnText: { color: '#EF4444', fontWeight: 'bold', fontSize: 14 }
});
