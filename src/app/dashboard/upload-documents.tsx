import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Alert, ActivityIndicator } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { supabase } from '../../lib/supabase';

export default function UploadDocuments() {
  const documentsList = [
    { id: 'ktp', title: 'KTP (Asli & Fotokopi)', desc: 'Scan KTP asli dan fotokopi menjadi 1 file PDF.' },
    { id: 'kk', title: 'Kartu Keluarga (Asli & Fotokopi)', desc: 'Scan KK asli dan fotokopi menjadi 1 file PDF.' },
    { id: 'akta', title: 'Akta Kelahiran (Asli & Fotokopi)', desc: 'Scan Akta Kelahiran asli dan fotokopi.' },
    { id: 'ijazah', title: 'Ijazah / SKL', desc: 'Scan Ijazah dari SD hingga pendidikan terakhir.' },
    { id: 'skck', title: 'SKCK', desc: 'Surat Keterangan Catatan Kepolisian yang masih berlaku.' },
    { id: 'paspor', title: 'Paspor (Opsional)', desc: 'Scan Paspor yang masih aktif jika sudah ada.' },
    { id: 'foto', title: 'Pasfoto 4x6', desc: 'Latar belakang putih dengan pakaian formal.' },
    { id: 'izin', title: 'Surat Izin Orang Tua/Wali', desc: 'Surat izin bertanda tangan orang tua atau wali.' },
    { id: 'sehat', title: 'Surat Keterangan Sehat', desc: 'Dari klinik atau rumah sakit terdekat.' },
    { id: 'npwp', title: 'NPWP (Opsional)', desc: 'Scan NPWP asli jika ada.' },
  ];

  const [uploads, setUploads] = useState<Record<string, { url: string, status: string }>>({});
  const [loading, setLoading] = useState(true);
  const [uploadingId, setUploadingId] = useState<string | null>(null);

  useEffect(() => {
    fetchExistingDocuments();
  }, []);

  const fetchExistingDocuments = async () => {
    setLoading(true);
    const { data: authData } = await supabase.auth.getUser();
    if (authData?.user) {
      const { data: docs } = await supabase.from('documents').select('document_type, file_url, status').eq('user_id', authData.user.id);
      if (docs) {
        const existing: Record<string, { url: string, status: string }> = {};
        docs.forEach(d => {
          existing[d.document_type] = { url: d.file_url, status: d.status };
        });
        setUploads(existing);
      }
    }
    setLoading(false);
  };

  const handleUpload = async (docId: string) => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'image/*'],
        copyToCacheDirectory: true,
      });

      if (result.canceled || !result.assets || result.assets.length === 0) {
        return;
      }

      setUploadingId(docId);
      const asset = result.assets[0];
      
      const { data: authData } = await supabase.auth.getUser();
      if (!authData?.user) throw new Error("User not authenticated");
      
      const userId = authData.user.id;
      const fileExt = asset.name.split('.').pop();
      const fileName = `${userId}/${docId}-${Date.now()}.${fileExt}`;

      let fileBody: any = null;

      if (Platform.OS === 'web') {
        const response = await fetch(asset.uri);
        fileBody = await response.blob();
      } else {
        fileBody = {
          uri: asset.uri,
          type: asset.mimeType || 'application/octet-stream',
          name: asset.name,
        };
      }

      // Upload ke Storage Bucket
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('documents')
        .upload(fileName, fileBody, {
          contentType: asset.mimeType || 'application/octet-stream',
          upsert: true
        });

      if (uploadError) throw uploadError;

      // Dapatkan public URL
      const { data: publicUrlData } = supabase.storage.from('documents').getPublicUrl(fileName);
      const publicUrl = publicUrlData.publicUrl;

      // Cek apakah dokumen ini sudah ada di tabel `documents`
      const { data: existingDoc } = await supabase.from('documents')
        .select('id')
        .eq('user_id', userId)
        .eq('document_type', docId)
        .single();

      if (existingDoc) {
        // Update
        await supabase.from('documents')
          .update({ file_url: publicUrl, status: 'pending' })
          .eq('id', existingDoc.id);
      } else {
        // Insert
        await supabase.from('documents')
          .insert([{ user_id: userId, document_type: docId, file_url: publicUrl, status: 'pending' }]);
      }

      setUploads(prev => ({ ...prev, [docId]: { url: publicUrl, status: 'pending' } }));
      Alert.alert("Berhasil", "Dokumen berhasil diunggah.");

    } catch (error: any) {
      console.error(error);
      Alert.alert("Gagal", error.message || "Terjadi kesalahan saat mengunggah dokumen.");
    } finally {
      setUploadingId(null);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#8B4513" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.pageTitle}>Upload Persyaratan Dokumen</Text>
        <Text style={styles.pageSubtitle}>Silakan lengkapi dokumen di bawah ini untuk keperluan pendaftaran dan sertifikasi internasional.</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.progressBox}>
          <Text style={styles.progressText}>
            Progress: {Object.keys(uploads).length} / {documentsList.length} Dokumen
          </Text>
          <View style={styles.progressBarBg}>
            <View 
              style={[
                styles.progressBarFill, 
                { width: `${(Object.keys(uploads).length / documentsList.length) * 100}%` }
              ]} 
            />
          </View>
        </View>

        {documentsList.map(doc => {
          const docData = uploads[doc.id];
          const isUploaded = !!docData;
          const status = docData?.status || 'none';
          
          return (
            <View key={doc.id} style={styles.docItem}>
              <View style={styles.docInfo}>
                <View style={styles.docTitleRow}>
                  {isUploaded && <Text style={styles.checkIcon}>{status === 'approved' ? '✅' : '⏳'}</Text>}
                  <Text style={[styles.docTitle, isUploaded && styles.docTitleDone]}>{doc.title}</Text>
                  
                  {isUploaded && (
                    <View style={[
                      styles.statusBadge, 
                      status === 'approved' ? styles.statusBadgeApproved : 
                      status === 'rejected' ? styles.statusBadgeRejected : styles.statusBadgePending
                    ]}>
                      <Text style={[
                        styles.statusBadgeText,
                        status === 'approved' ? styles.statusBadgeTextApproved : 
                        status === 'rejected' ? styles.statusBadgeTextRejected : styles.statusBadgeTextPending
                      ]}>
                        {status.toUpperCase()}
                      </Text>
                    </View>
                  )}
                </View>
                <Text style={styles.docDesc}>{doc.desc}</Text>
              </View>
              
              <TouchableOpacity 
                style={[styles.uploadBtn, isUploaded && styles.uploadBtnDone]}
                onPress={() => handleUpload(doc.id)}
                disabled={uploadingId === doc.id || status === 'approved'}
              >
                {uploadingId === doc.id ? (
                  <ActivityIndicator size="small" color="#8B4513" />
                ) : (
                  <Text style={[styles.uploadBtnText, isUploaded && styles.uploadBtnTextDone]}>
                    {status === 'approved' ? 'Selesai' : isUploaded ? 'Ganti File' : 'Upload'}
                  </Text>
                )}
              </TouchableOpacity>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  contentContainer: { padding: 24, paddingBottom: 100 },
  header: { marginBottom: 24 },
  pageTitle: { fontSize: 24, fontWeight: 'bold', color: '#2A1711', marginBottom: 8 },
  pageSubtitle: { fontSize: 15, color: '#555', lineHeight: 22 },
  card: { backgroundColor: '#FFF', borderRadius: 12, padding: 24, elevation: 3 },
  progressBox: { marginBottom: 24, paddingBottom: 24, borderBottomWidth: 1, borderBottomColor: '#EFEFEF' },
  progressText: { fontSize: 14, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  progressBarBg: { height: 8, backgroundColor: '#EEEEEE', borderRadius: 4, overflow: 'hidden' },
  progressBarFill: { height: '100%', backgroundColor: '#4CAF50' },
  docItem: { flexDirection: Platform.OS === 'web' ? 'row' : 'column', justifyContent: 'space-between', alignItems: Platform.OS === 'web' ? 'center' : 'flex-start', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F5F5F5', gap: 12 },
  docInfo: { flex: 1, paddingRight: 16 },
  docTitleRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', marginBottom: 4, gap: 8 },
  checkIcon: { fontSize: 14 },
  docTitle: { fontSize: 15, fontWeight: 'bold', color: '#333' },
  docTitleDone: { color: '#4CAF50' },
  statusBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  statusBadgePending: { backgroundColor: '#FEF3C7' },
  statusBadgeApproved: { backgroundColor: '#DCFCE7' },
  statusBadgeRejected: { backgroundColor: '#FEE2E2' },
  statusBadgeText: { fontSize: 10, fontWeight: 'bold' },
  statusBadgeTextPending: { color: '#92400E' },
  statusBadgeTextApproved: { color: '#166534' },
  statusBadgeTextRejected: { color: '#991B1B' },
  docDesc: { fontSize: 13, color: '#777', marginTop: 4 },
  uploadBtn: { borderWidth: 1, borderColor: '#8B4513', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 6, alignSelf: Platform.OS === 'web' ? 'center' : 'flex-start', minWidth: 100, alignItems: 'center' },
  uploadBtnDone: { borderColor: '#CCC', backgroundColor: '#FAFAFA' },
  uploadBtnText: { color: '#8B4513', fontWeight: '600', fontSize: 13 },
  uploadBtnTextDone: { color: '#666' }
});
