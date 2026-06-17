import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform, Alert } from 'react-native';
import { router } from 'expo-router';
import { supabase } from '../../../lib/supabase';

type Question = {
  id: number;
  material_id: number;
  text: string;
  materials?: {
    title: string;
    course_id: number;
    courses?: {
      title: string;
    };
  };
};

type Course = {
  id: number;
  title: string;
};

export default function AdminQuestions() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [materials, setMaterials] = useState<any[]>([]);
  const [selectedCourseId, setSelectedCourseId] = useState<number | null>(null);
  const [selectedMaterialId, setSelectedMaterialId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    setSelectedMaterialId(null);
    fetchMaterials();
    fetchQuestions();
  }, [selectedCourseId]);

  useEffect(() => {
    fetchQuestions();
  }, [selectedMaterialId]);

  const fetchCourses = async () => {
    const { data } = await supabase.from('courses').select('id, title').order('id');
    if (data) {
      setCourses(data);
      if (data.length > 0 && !selectedCourseId) setSelectedCourseId(data[0].id);
    }
  };

  const fetchMaterials = async () => {
    if (!selectedCourseId) {
      setMaterials([]);
      return;
    }
    const { data } = await supabase.from('materials').select('id, title').eq('course_id', selectedCourseId).order('order_index');
    if (data) setMaterials(data);
  };

  const fetchQuestions = async () => {
    setLoading(true);
    let query = supabase.from('questions').select(`
      *,
      materials!inner (
        title,
        course_id,
        courses (
          title
        )
      )
    `).order('id', { ascending: false });

    if (selectedCourseId) {
      query = query.eq('materials.course_id', selectedCourseId);
    }
    
    if (selectedMaterialId) {
      query = query.eq('material_id', selectedMaterialId);
    }

    const { data, error } = await query;
    if (data) setQuestions(data as any);
    setLoading(false);
  };

  const handleDelete = async (id: number) => {
    const action = async () => {
      await supabase.from('questions').delete().eq('id', id);
      fetchQuestions();
    };

    if (Platform.OS === 'web') {
      if (window.confirm('Yakin ingin menghapus soal ini?')) action();
    } else {
      Alert.alert('Hapus', 'Yakin ingin menghapus soal ini?', [
        { text: 'Batal', style: 'cancel' },
        { text: 'Hapus', style: 'destructive', onPress: action }
      ]);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.pageTitle}>Manajemen Bank Soal</Text>
          <Text style={styles.pageSubtitle}>Kelola pertanyaan pilihan ganda untuk setiap modul materi.</Text>
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={() => router.push('/admin/questions/form')}>
          <Text style={styles.addBtnText}>+ Tambah Soal</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filterContainer}>
        <Text style={styles.filterLabel}>Filter Soal berdasarkan Course:</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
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
        
        {selectedCourseId && materials.length > 0 && (
          <>
            <Text style={[styles.filterLabel, { marginTop: 16 }]}>Filter berdasarkan Modul Materi:</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
              <TouchableOpacity 
                style={[styles.filterChip, selectedMaterialId === null && styles.filterChipActive]}
                onPress={() => setSelectedMaterialId(null)}
              >
                <Text style={[styles.filterChipText, selectedMaterialId === null && styles.filterChipTextActive]}>Semua Modul</Text>
              </TouchableOpacity>
              {materials.map(mat => (
                <TouchableOpacity 
                  key={mat.id}
                  style={[styles.filterChip, selectedMaterialId === mat.id && styles.filterChipActive]}
                  onPress={() => setSelectedMaterialId(mat.id)}
                >
                  <Text style={[styles.filterChipText, selectedMaterialId === mat.id && styles.filterChipTextActive]}>{mat.title}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </>
        )}
      </View>

      <View style={styles.card}>
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.th, { flex: 3 }]}>Teks Soal</Text>
            <Text style={[styles.th, { flex: 1 }]}>Modul Materi</Text>
            <Text style={[styles.th, { flex: 1, textAlign: 'center' }]}>Aksi</Text>
          </View>
          
          {loading ? (
             <Text style={{ padding: 20, textAlign: 'center', color: '#64748B' }}>Memuat data...</Text>
          ) : questions.length === 0 ? (
             <Text style={{ padding: 20, textAlign: 'center', color: '#64748B' }}>Belum ada soal untuk course ini.</Text>
          ) : (
            questions.map(q => (
              <View key={q.id} style={styles.tableRow}>
                <View style={[styles.td, { flex: 3 }]}>
                  <Text style={styles.qText} numberOfLines={2}>{q.text}</Text>
                </View>
                <View style={[styles.td, { flex: 1 }]}>
                  <Text style={styles.tdText}>{q.materials?.title || '-'}</Text>
                </View>
                <View style={[styles.td, { flex: 1, flexDirection: 'row', justifyContent: 'center', gap: 8 }]}>
                  <TouchableOpacity style={styles.editBtn} onPress={() => router.push(`/admin/questions/form?id=${q.id}`)}>
                    <Text style={styles.editBtnText}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDelete(q.id)}>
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
  qText: { fontSize: 14, fontWeight: 'bold', color: '#1E293B' },
  tdText: { fontSize: 14, color: '#334155' },
  editBtn: { backgroundColor: '#F1F5F9', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 4 },
  editBtnText: { color: '#2563EB', fontSize: 12, fontWeight: 'bold' },
  deleteBtn: { backgroundColor: '#FEE2E2', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 4 },
  deleteBtnText: { color: '#DC2626', fontSize: 12, fontWeight: 'bold' }
});
