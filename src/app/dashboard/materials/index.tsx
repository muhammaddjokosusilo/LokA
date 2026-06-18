import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { supabase } from '../../../lib/supabase';

type Material = {
  id: number;
  title: string;
  order_index: number;
  duration_minutes?: number;
};

export default function MaterialsList() {
<<<<<<< HEAD
  const [materials, setMaterials] = useState<(Material & { status: string })[]>([]);
=======
  const [materials, setMaterials] = useState<(Material & { status: string; duration: string })[]>([]);
>>>>>>> ef5f88b (first commit)
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMaterials();
  }, []);

  const fetchMaterials = async () => {
    setLoading(true);
    const { data: authData } = await supabase.auth.getUser();
    if (!authData?.user) return;

    const userId = authData.user.id;
    const { data: profile } = await supabase.from('profiles').select('course_id').eq('id', userId).single();
    
    if (!profile?.course_id) {
      setLoading(false);
      return;
    }

    const { data: mats } = await supabase.from('materials').select('*').eq('course_id', profile.course_id).order('order_index');
    const { data: progress } = await supabase.from('user_progress').select('material_id').eq('user_id', userId);
    
    if (mats) {
      const completedIds = progress?.map(p => p.material_id) || [];
      let foundActive = false;

      const processedMaterials = mats.map((mat) => {
        let status = 'Terkunci';
        
        if (completedIds.includes(mat.id)) {
          status = 'Selesai';
        } else if (!foundActive) {
          status = 'Belum';
          foundActive = true;
        }

        return {
          ...mat,
          status,
          duration: mat.duration_minutes ? `${mat.duration_minutes} Menit` : '60 Menit' // Fallback
        };
      });

      setMaterials(processedMaterials);
    }
    setLoading(false);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.pageTitle}>Daftar Materi</Text>
      <Text style={styles.pageSubtitle}>Lanjutkan proses belajar Anda dengan materi yang telah disediakan.</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#8B4513" style={{ marginTop: 50 }} />
      ) : materials.length === 0 ? (
        <Text style={{ textAlign: 'center', color: '#888', marginTop: 50 }}>Belum ada materi untuk course ini.</Text>
      ) : (
        <View style={styles.grid}>
          {materials.map(mat => (
            <View key={mat.id} style={styles.card}>
              <View style={[styles.cardHeader, mat.status === 'Selesai' ? styles.bgSuccess : mat.status === 'Belum' ? styles.bgActive : styles.bgLocked]}>
                <Text style={styles.icon}>
                  {mat.status === 'Selesai' ? '✅' : mat.status === 'Belum' ? '▶️' : '🔒'}
                </Text>
              </View>
              <View style={styles.cardBody}>
                <Text style={styles.moduleBadge}>Modul {mat.order_index}</Text>
                <Text style={styles.moduleTitle}>{mat.title}</Text>
                <Text style={styles.moduleDuration}>⏱ {mat.duration}</Text>
                <Text style={{ marginBottom: 12, fontSize: 13, color: mat.status === 'Selesai' ? '#4CAF50' : '#888', fontWeight: 'bold' }}>
                  Status: {mat.status === 'Selesai' ? 'Selesai Dipelajari' : mat.status === 'Belum' ? 'Belum Dikerjakan' : 'Terkunci'}
                </Text>
                
                <TouchableOpacity 
                  style={[styles.btn, mat.status === 'Terkunci' && styles.btnDisabled]}
                  disabled={mat.status === 'Terkunci'}
                  onPress={() => router.push(`/dashboard/materials/${mat.id}`)}
                >
                  <Text style={styles.btnText}>
                    {mat.status === 'Selesai' ? 'Ulas Materi' : mat.status === 'Belum' ? 'Mulai Belajar' : 'Terkunci'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA' },
  contentContainer: { padding: 24, paddingBottom: 100 },
  pageTitle: { fontSize: 24, fontWeight: 'bold', color: '#2A1711', marginBottom: 8 },
  pageSubtitle: { fontSize: 14, color: '#555', marginBottom: 24 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 20, justifyContent: 'center' },
  card: { backgroundColor: '#FFF', width: '100%', maxWidth: 350, borderRadius: 12, overflow: 'hidden', elevation: 3 },
  cardHeader: { height: 120, justifyContent: 'center', alignItems: 'center' },
  bgSuccess: { backgroundColor: '#C8E6C9' },
  bgActive: { backgroundColor: '#FFE0B2' },
  bgLocked: { backgroundColor: '#EEEEEE' },
  icon: { fontSize: 40 },
  cardBody: { padding: 20 },
  moduleBadge: { fontSize: 12, color: '#8B4513', fontWeight: 'bold', marginBottom: 8, backgroundColor: '#FFF0E6', alignSelf: 'flex-start', paddingVertical: 4, paddingHorizontal: 8, borderRadius: 4 },
  moduleTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 8, lineHeight: 22 },
  moduleDuration: { fontSize: 13, color: '#777', marginBottom: 4 },
  btn: { backgroundColor: '#8B4513', paddingVertical: 10, alignItems: 'center', borderRadius: 6 },
  btnDisabled: { backgroundColor: '#CCC' },
  btnText: { color: '#FFF', fontWeight: 'bold', fontSize: 14 }
});
