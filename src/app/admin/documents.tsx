import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Alert, Linking } from 'react-native';
import { supabase } from '../../lib/supabase';

type Document = {
  id: string;
  user_id: string;
  document_type: string;
  file_url: string;
  status: string;
  uploaded_at: string;
  profiles?: { full_name: string };
};

export default function AdminDocuments() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('documents')
      .select('*, profiles(full_name)')
      .order('uploaded_at', { ascending: false });
    
    if (data) setDocuments(data as any);
    setLoading(false);
  };

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    const action = async () => {
      const { error } = await supabase.from('documents').update({ status: newStatus }).eq('id', id);
      if (!error) {
        setDocuments(prev => prev.map(d => d.id === id ? { ...d, status: newStatus } : d));
      } else {
        if (Platform.OS === 'web') alert(`Error: ${error.message}`);
        else Alert.alert('Error', error.message);
      }
    };

    const actionName = newStatus === 'approved' ? 'menyetujui' : 'menolak';
    if (Platform.OS === 'web') {
      if (window.confirm(`Yakin ingin ${actionName} dokumen ini?`)) action();
    } else {
      Alert.alert('Konfirmasi', `Yakin ingin ${actionName} dokumen ini?`, [
        { text: 'Batal', style: 'cancel' },
        { text: 'Ya', onPress: action }
      ]);
    }
  };

  const openDocument = (url: string) => {
    if (!url) return;
<<<<<<< HEAD
    // In a real app with Supabase Storage, we would use getPublicUrl or createSignedUrl
    // Assuming file_url is a public URL for now
    Linking.openURL(url).catch(e => {
=======
    
    let targetUrl = url;
    // Jika file berupa PDF, lapisi dengan Google Docs Viewer untuk kompabilitas Android/iOS
    if (url.toLowerCase().endsWith('.pdf') || url.toLowerCase().includes('.pdf?') || url.toLowerCase().includes('/pdf')) {
      targetUrl = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(url)}`;
    }
    
    Linking.openURL(targetUrl).catch(e => {
>>>>>>> ef5f88b (first commit)
       if (Platform.OS === 'web') alert('Tidak dapat membuka dokumen');
       else Alert.alert('Error', 'Tidak dapat membuka dokumen');
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.pageTitle}>Verifikasi Dokumen</Text>
      <Text style={styles.pageSubtitle}>Periksa dan validasi dokumen persyaratan yang diunggah pengguna.</Text>

      <View style={styles.card}>
        {loading ? (
          <Text style={{ textAlign: 'center', padding: 20, color: '#888' }}>Memuat data dokumen...</Text>
        ) : documents.length === 0 ? (
          <Text style={{ textAlign: 'center', padding: 20, color: '#888' }}>Belum ada dokumen yang diunggah.</Text>
        ) : (
          documents.map(doc => (
            <View key={doc.id} style={styles.docItem}>
              <View style={styles.docInfo}>
                <Text style={styles.userName}>{doc.profiles?.full_name || 'User Tidak Diketahui'}</Text>
                <Text style={styles.docDetail}>Jenis Dokumen: <Text style={styles.docType}>{doc.document_type.toUpperCase()}</Text></Text>
                <Text style={styles.uploadDate}>Diunggah: {new Date(doc.uploaded_at).toLocaleDateString('id-ID')}</Text>
                
                <View style={styles.statusRow}>
                  <Text style={styles.statusLabel}>Status:</Text>
                  <Text style={[
                    styles.statusBadge, 
                    doc.status === 'approved' ? styles.statusApproved : 
                    doc.status === 'rejected' ? styles.statusRejected : styles.statusPending
                  ]}>
                    {doc.status.toUpperCase()}
                  </Text>
                </View>

                <TouchableOpacity style={styles.viewDocBtn} onPress={() => openDocument(doc.file_url)}>
                  <Text style={styles.viewDocText}>👁️ Lihat Dokumen</Text>
                </TouchableOpacity>
              </View>

              {doc.status === 'pending' && (
                <View style={styles.actionButtons}>
                  <TouchableOpacity style={styles.approveBtn} onPress={() => handleUpdateStatus(doc.id, 'approved')}>
                    <Text style={styles.approveBtnText}>Valid</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.rejectBtn} onPress={() => handleUpdateStatus(doc.id, 'rejected')}>
                    <Text style={styles.rejectBtnText}>Tolak</Text>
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
  container: {
    flex: 1,
    backgroundColor: '#F0F2F5',
  },
  contentContainer: {
    padding: 24,
    paddingBottom: 100,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 8,
  },
  pageSubtitle: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    padding: 20,
  },
  docItem: {
    flexDirection: Platform.OS === 'web' ? 'row' : 'column',
    justifyContent: 'space-between',
    alignItems: Platform.OS === 'web' ? 'center' : 'flex-start',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    gap: 16,
  },
  docInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 4,
  },
  docDetail: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 4,
  },
  docType: {
    color: '#334155',
    fontWeight: '600',
  },
  uploadDate: {
    fontSize: 13,
    color: '#94A3B8',
    marginBottom: 12,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusLabel: {
    fontSize: 13,
    color: '#64748B',
    marginRight: 8,
  },
  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
    fontSize: 11,
    fontWeight: 'bold',
  },
  statusPending: {
    backgroundColor: '#FEF3C7',
    color: '#92400E',
  },
  statusApproved: {
    backgroundColor: '#DCFCE7',
    color: '#166534',
  },
  statusRejected: {
    backgroundColor: '#FEE2E2',
    color: '#991B1B',
  },
  viewDocBtn: {
    alignSelf: 'flex-start',
    backgroundColor: '#F1F5F9',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 4,
  },
  viewDocText: {
    color: '#334155',
    fontSize: 13,
    fontWeight: '600',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  approveBtn: {
    backgroundColor: '#10B981',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  approveBtnText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 13,
  },
  rejectBtn: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#EF4444',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  rejectBtnText: {
    color: '#EF4444',
    fontWeight: 'bold',
    fontSize: 13,
  }
});
