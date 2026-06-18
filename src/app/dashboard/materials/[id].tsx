import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, useWindowDimensions, ActivityIndicator, Platform } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { supabase } from '../../../lib/supabase';
import { WebView } from 'react-native-webview';

type Material = {
  id: number;
  title: string;
  description: string;
  video_url: string;
  order_index: number;
};

export default function MaterialDetail() {
  const { id } = useLocalSearchParams();
  const { width } = useWindowDimensions();
  const isLargeScreen = width >= 768;

  const [material, setMaterial] = useState<Material | null>(null);
  const [nextMaterialId, setNextMaterialId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [isLocked, setIsLocked] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    fetchMaterial();
  }, [id]);

  const fetchMaterial = async () => {
    setLoading(true);
    const { data: matData } = await supabase.from('materials').select('*').eq('id', id).single();
    if (matData) {
      setMaterial(matData);
      
      const { data: authData } = await supabase.auth.getUser();
      if (authData?.user) {
        const userId = authData.user.id;
        
        // Fetch all progress
        const { data: progress } = await supabase.from('user_progress').select('material_id').eq('user_id', userId);
        const completedIds = progress?.map(p => p.material_id) || [];
        
        if (completedIds.includes(matData.id)) {
          setIsCompleted(true);
        } else {
          // Check if previous materials are completed
          const { data: previousMats } = await supabase.from('materials')
            .select('id')
            .eq('course_id', matData.course_id)
            .lt('order_index', matData.order_index);
            
          if (previousMats) {
            const allPreviousCompleted = previousMats.every(pm => completedIds.includes(pm.id));
            if (!allPreviousCompleted) {
              setIsLocked(true);
            }
          }
        }
      }

      const { data: nextData } = await supabase.from('materials')
        .select('id')
        .eq('course_id', matData.course_id)
        .gt('order_index', matData.order_index)
        .order('order_index', { ascending: true })
        .limit(1)
        .single();
        
      if (nextData) {
        setNextMaterialId(nextData.id);
      } else {
        setNextMaterialId(null);
      }
    }
    setLoading(false);
  };

  const getEmbedUrl = (url: string) => {
    if (!url) return '';
<<<<<<< HEAD
    if (url.includes('youtube.com/watch?v=')) {
      return url.replace('youtube.com/watch?v=', 'youtube.com/embed/');
    }
    if (url.includes('youtu.be/')) {
      return url.replace('youtu.be/', 'youtube.com/embed/');
    }
    return url; // fallback
=======
    let videoId = '';
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    if (match && match[2].length === 11) {
      videoId = match[2];
    }
    return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
>>>>>>> ef5f88b (first commit)
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#8B4513" />
      </View>
    );
  }

  if (!material) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text>Materi tidak ditemukan.</Text>
        <TouchableOpacity style={{ marginTop: 20 }} onPress={() => router.back()}>
          <Text style={{ color: '#8B4513', fontWeight: 'bold' }}>Kembali</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (isLocked) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ fontSize: 40, marginBottom: 16 }}>🔒</Text>
        <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#333' }}>Materi Terkunci</Text>
        <Text style={{ marginTop: 8, color: '#666', textAlign: 'center', paddingHorizontal: 20 }}>Anda harus menyelesaikan materi sebelumnya untuk mengakses materi ini.</Text>
        <TouchableOpacity style={{ marginTop: 20, backgroundColor: '#8B4513', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 6 }} onPress={() => router.back()}>
          <Text style={{ color: '#FFF', fontWeight: 'bold' }}>Kembali</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const embedUrl = getEmbedUrl(material.video_url);

  return (
<<<<<<< HEAD
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backText}>← Kembali ke Daftar Materi</Text>
      </TouchableOpacity>

      <View style={[styles.mainLayout, isLargeScreen && styles.mainLayoutLarge]}>
        <View style={styles.videoSection}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <Text style={styles.moduleBadge}>Modul {material.order_index}</Text>
            {isCompleted && <Text style={styles.completedBadge}>✅ Selesai</Text>}
          </View>
          <Text style={styles.title}>{material.title}</Text>
          
          <View style={styles.videoContainer}>
            {embedUrl ? (
              Platform.OS === 'web' ? (
                <iframe 
                  src={embedUrl} 
                  style={{ width: '100%', height: '100%', border: 'none', borderRadius: 12 }}
                  allowFullScreen
                />
              ) : (
                <WebView 
                  source={{ uri: embedUrl }} 
                  style={{ flex: 1, borderRadius: 12 }} 
                  allowsFullscreenVideo
                  javaScriptEnabled
                />
              )
            ) : (
=======
    <View style={{ flex: 1, backgroundColor: '#F5F7FA' }}>
      {Platform.OS !== 'web' && (
        <View style={styles.mobileHeader}>
          <TouchableOpacity style={styles.mobileBackBtn} onPress={() => router.push('/dashboard/materials')}>
            <Text style={styles.mobileBackIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.mobileHeaderTitle} numberOfLines={1}>Detail Materi</Text>
          <View style={{ width: 40 }} />
        </View>
      )}

      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.push('/dashboard/materials')}>
          <Text style={styles.backText}>← Kembali ke Daftar Materi</Text>
        </TouchableOpacity>

        <View style={[styles.mainLayout, isLargeScreen && styles.mainLayoutLarge]}>
          <View style={styles.videoSection}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <Text style={styles.moduleBadge}>Modul {material.order_index}</Text>
              {isCompleted && <Text style={styles.completedBadge}>✅ Selesai</Text>}
            </View>
            <Text style={styles.title}>{material.title}</Text>
            
            <View style={styles.videoContainer}>
              {embedUrl ? (
                Platform.OS === 'web' ? (
                  <iframe 
                    src={embedUrl} 
                    style={{ width: '100%', height: '100%', border: 'none', borderRadius: 12 }}
                    allowFullScreen
                  />
                ) : (
                  <WebView 
                    source={{ uri: embedUrl }} 
                    style={{ flex: 1, borderRadius: 12 }} 
                    allowsFullscreenVideo
                    javaScriptEnabled
                    domStorageEnabled
                    startInLoadingState
                    originWhitelist={['*']}
                  />
                )
              ) : (
>>>>>>> ef5f88b (first commit)
              <View style={styles.videoPlaceholder}>
                <Text style={styles.playIcon}>▶️</Text>
                <Text style={styles.videoText}>Video Tidak Tersedia</Text>
              </View>
            )}
          </View>

          <View style={styles.descBox}>
            <Text style={styles.descTitle}>Deskripsi Materi</Text>
            <Text style={styles.descText}>
              {material.description || 'Tidak ada deskripsi untuk materi ini.'}
            </Text>
          </View>
        </View>

        <View style={styles.sidebarSection}>
          <View style={styles.actionCard}>
            <Text style={styles.actionTitle}>Sudah Paham Materi Ini?</Text>
            <Text style={styles.actionDesc}>Ikuti test online untuk menguji pemahaman Anda sebelum melanjutkan ke modul berikutnya. Batas lulus minimum: 90.</Text>
            
            <TouchableOpacity style={styles.testBtn} onPress={() => router.push(`/dashboard/test/${id}`)}>
              <Text style={styles.testBtnText}>Mulai Test Online</Text>
            </TouchableOpacity>
          </View>

          {nextMaterialId && (
            <View style={styles.actionCard}>
              <Text style={styles.actionTitle}>Materi Selanjutnya</Text>
              <Text style={styles.actionDesc}>Modul {material.order_index + 1}</Text>
              <TouchableOpacity 
                style={styles.nextBtn} 
                onPress={() => router.replace(`/dashboard/materials/${nextMaterialId}`)}
              >
                <Text style={styles.nextBtnText}>Lanjut ke Modul Berikutnya</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
<<<<<<< HEAD
    </ScrollView>
=======
      </ScrollView>
    </View>
>>>>>>> ef5f88b (first commit)
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  contentContainer: { padding: 24, paddingBottom: 100 },
  backBtn: { marginBottom: 20 },
  backText: { color: '#8B4513', fontWeight: '600', fontSize: 15 },
  mainLayout: { flexDirection: 'column', gap: 24, width: '100%' },
  mainLayoutLarge: { flexDirection: 'row' },
  videoSection: { flex: 2.5, width: '100%' },
  sidebarSection: { flex: 1, gap: 20, width: '100%' },
  moduleBadge: { fontSize: 14, color: '#8B4513', fontWeight: 'bold' },
  completedBadge: { fontSize: 14, color: '#4CAF50', fontWeight: 'bold' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#2A1711', marginBottom: 20 },
  videoContainer: { width: '100%', aspectRatio: 16 / 9, backgroundColor: '#000', borderRadius: 12, overflow: 'hidden', marginBottom: 24 },
  videoPlaceholder: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  playIcon: { fontSize: 60, color: '#FFF', marginBottom: 10 },
  videoText: { color: '#FFF', fontSize: 16 },
  descBox: { backgroundColor: '#FFF', padding: 24, borderRadius: 12, elevation: 3 },
  descTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 12 },
  descText: { fontSize: 15, color: '#555', lineHeight: 24 },
  actionCard: { backgroundColor: '#FFF', padding: 20, borderRadius: 12, elevation: 3 },
  actionTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 8 },
  actionDesc: { fontSize: 14, color: '#666', marginBottom: 16, lineHeight: 20 },
  testBtn: { backgroundColor: '#8B4513', paddingVertical: 12, alignItems: 'center', borderRadius: 8 },
  testBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },
  nextBtn: { borderWidth: 1, borderColor: '#8B4513', paddingVertical: 12, alignItems: 'center', borderRadius: 8 },
<<<<<<< HEAD
  nextBtnText: { color: '#8B4513', fontWeight: 'bold', fontSize: 14 }
=======
  nextBtnText: { color: '#8B4513', fontWeight: 'bold', fontSize: 14 },
  mobileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFF',
    paddingTop: Platform.OS === 'ios' ? 44 : 12,
    paddingBottom: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  mobileBackBtn: {
    padding: 8,
    marginLeft: -8,
  },
  mobileBackIcon: {
    fontSize: 24,
    color: '#8B4513',
    fontWeight: 'bold',
  },
  mobileHeaderTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2A1711',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 16,
  },
>>>>>>> ef5f88b (first commit)
});
