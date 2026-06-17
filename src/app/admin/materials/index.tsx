import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Alert } from 'react-native';
import { router } from 'expo-router';
import { supabase } from '../../../lib/supabase';

type Material = {
  id: number;
  title: string;
  duration_minutes: number;
  order_index: number;
  course_id: number;
  courses?: { title: string };
};

type Course = {
  id: number;
  title: string;
};

export default function AdminMaterials() {
  const [materials, setMaterials] = useState<Material[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCourseId, setSelectedCourseId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    fetchMaterials();
  }, [selectedCourseId]);

  const fetchCourses = async () => {
    const { data } = await supabase.from('courses').select('id, title').order('id');
    if (data) {
      setCourses(data);
      if (data.length > 0 && !selectedCourseId) setSelectedCourseId(data[0].id);
    }
  };

  const fetchMaterials = async () => {
    setLoading(true);
    let query = supabase.from('materials').select('*, courses(title)').order('order_index');
    if (selectedCourseId) {
      query = query.eq('course_id', selectedCourseId);
    }

    const { data, error } = await query;
    if (data) setMaterials(data as any);
    setLoading(false);
  };

  const handleDelete = async (id: number) => {
    const action = async () => {
      await supabase.from('materials').delete().eq('id', id);
      fetchMaterials();
    };

    if (Platform.OS === 'web') {
      if (window.confirm('Yakin ingin menghapus materi ini?')) action();
    } else {
      Alert.alert('Hapus', 'Yakin ingin menghapus materi ini?', [
        { text: 'Batal', style: 'cancel' },
        { text: 'Hapus', style: 'destructive', onPress: action }
      ]);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.pageTitle}>Manajemen Materi</Text>
          <Text style={styles.pageSubtitle}>Kelola kurikulum, video pembelajaran, dan urutan modul.</Text>
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={() => router.push('/admin/materials/form')}>
          <Text style={styles.addBtnText}>+ Tambah Materi</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filterContainer}>
        <Text style={styles.filterLabel}>Filter berdasarkan Course:</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          <TouchableOpacity
            style={[styles.filterChip, selectedCourseId === null && styles.filterChipActive]}
            onPress={() => setSelectedCourseId(null)}
          >
            <Text style={[styles.filterChipText, selectedCourseId === null && styles.filterChipTextActive]}>Semua Course</Text>
          </TouchableOpacity>
          {courses.map(course => (
            <TouchableOpacity
              key={course.id}
              style={[styles.filterChip, selectedCourseId === course.id && styles.filterChipActive]}
              onPress={() => setSelectedCourseId(course.id)}
            >
              <Text style={[styles.filterChipText, selectedCourseId === course.id && styles.filterChipTextActive]}>{course.title}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.card}>
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.th, { flex: 0.5 }]}>Urutan</Text>
            <Text style={[styles.th, { flex: 2 }]}>Judul Materi</Text>
            <Text style={[styles.th, { flex: 1 }]}>Course</Text>
            <Text style={[styles.th, { flex: 1 }]}>Durasi</Text>
            <Text style={[styles.th, { flex: 1, textAlign: 'center' }]}>Aksi</Text>
          </View>

          {loading ? (
            <Text style={{ padding: 20, textAlign: 'center', color: '#64748B' }}>Memuat data...</Text>
          ) : materials.length === 0 ? (
            <Text style={{ padding: 20, textAlign: 'center', color: '#64748B' }}>Belum ada materi untuk course ini.</Text>
          ) : (
            materials.map(mat => (
              <View key={mat.id} style={styles.tableRow}>
                <View style={[styles.td, { flex: 0.5 }]}>
                  <Text style={styles.tdText}>Modul {mat.order_index}</Text>
                </View>
                <View style={[styles.td, { flex: 2 }]}>
                  <Text style={styles.matTitle}>{mat.title}</Text>
                </View>
                <View style={[styles.td, { flex: 1 }]}>
                  <Text style={styles.tdText}>{mat.courses?.title || '-'}</Text>
                </View>
                <View style={[styles.td, { flex: 1 }]}>
                  <Text style={styles.tdText}>{mat.duration_minutes} Menit</Text>
                </View>
                <View style={[styles.td, { flex: 1, flexDirection: 'row', justifyContent: 'center', gap: 8 }]}>
                  <TouchableOpacity style={styles.editBtn} onPress={() => router.push(`/admin/materials/form?id=${mat.id}`)}>
                    <Text style={styles.editBtnText}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDelete(mat.id)}>
                    <Text style={styles.deleteBtnText}>Hapus</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F2F5' },
  contentContainer: { padding: 24, paddingBottom: 100 },
  headerRow: { flexDirection: Platform.OS === 'web' ? 'row' : 'column', justifyContent: 'space-between', alignItems: Platform.OS === 'web' ? 'center' : 'flex-start', marginBottom: 24, gap: 16 },
  pageTitle: { fontSize: 24, fontWeight: 'bold', color: '#1E293B', marginBottom: 8 },
  pageSubtitle: { fontSize: 14, color: '#64748B' },
  addBtn: { backgroundColor: '#8B4513', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8 },
  addBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 15 },
  filterContainer: { marginBottom: 20 },
  filterLabel: { fontSize: 14, fontWeight: 'bold', color: '#334155', marginBottom: 8 },
  filterScroll: { flexDirection: 'row' },
  filterChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#FFF', borderWidth: 1, borderColor: '#CBD5E1', marginRight: 8 },
  filterChipActive: { backgroundColor: '#8B4513', borderColor: '#8B4513' },
  filterChipText: { color: '#475569', fontSize: 14, fontWeight: '500' },
  filterChipTextActive: { color: '#FFF' },
  card: { backgroundColor: '#FFF', borderRadius: 12, elevation: 2, overflow: 'hidden' },
  table: { width: '100%' },
  tableHeader: { flexDirection: 'row', backgroundColor: '#F8FAFC', paddingVertical: 12, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  th: { fontSize: 13, fontWeight: 'bold', color: '#64748B', textTransform: 'uppercase' },
  tableRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  td: { justifyContent: 'center' },
  matTitle: { fontSize: 15, fontWeight: 'bold', color: '#1E293B' },
  tdText: { fontSize: 14, color: '#334155' },
  editBtn: { backgroundColor: '#F1F5F9', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 4 },
  editBtnText: { color: '#2563EB', fontSize: 12, fontWeight: 'bold' },
  deleteBtn: { backgroundColor: '#FEE2E2', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 4 },
  deleteBtnText: { color: '#DC2626', fontSize: 12, fontWeight: 'bold' }
});
