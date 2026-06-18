import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert, Platform } from 'react-native';
import { supabase } from '../../../lib/supabase';
import { router, useLocalSearchParams } from 'expo-router';

type Course = {
  id: number;
  title: string;
};

export default function MaterialForm() {
  const { id } = useLocalSearchParams();
  const isEditing = !!id;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [duration, setDuration] = useState('');
  const [orderIndex, setOrderIndex] = useState('1');
  const [courses, setCourses] = useState<Course[]>([]);
  const [courseId, setCourseId] = useState<string>('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchCourses();
    if (isEditing) fetchMaterial();
  }, [id]);

  const fetchCourses = async () => {
    const { data } = await supabase.from('courses').select('id, title').order('id');
    if (data) {
      setCourses(data);
      if (data.length > 0 && !isEditing) setCourseId(data[0].id.toString());
    }
  };

  const fetchMaterial = async () => {
    const { data } = await supabase.from('materials').select('*').eq('id', id).single();
    if (data) {
      setTitle(data.title);
      setDescription(data.description || '');
      setVideoUrl(data.video_url || '');
      setDuration(data.duration_minutes?.toString() || '');
      setOrderIndex(data.order_index?.toString() || '1');
      if (data.course_id) setCourseId(data.course_id.toString());
    }
  };

  const handleSave = async () => {
    if (!title || !duration || !orderIndex || !courseId) {
      const msg = 'Harap isi kolom course, judul, durasi, dan urutan.';
      if (Platform.OS === 'web') alert(msg);
      else Alert.alert('Error', msg);
      return;
    }

    setSaving(true);
    const payload = {
      title,
      description,
      video_url: videoUrl,
      duration_minutes: parseInt(duration),
      order_index: parseInt(orderIndex),
      course_id: parseInt(courseId)
    };

    if (isEditing) {
      const { error } = await supabase.from('materials').update(payload).eq('id', id);
      if (!error) router.back();
    } else {
      const { error } = await supabase.from('materials').insert([payload]);
      if (!error) router.back();
    }
    setSaving(false);
  };

  return (
<<<<<<< HEAD
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backText}>← Kembali</Text>
      </TouchableOpacity>

      <Text style={styles.pageTitle}>{isEditing ? 'Edit Materi' : 'Tambah Materi Baru'}</Text>
=======
    <View style={{ flex: 1, backgroundColor: '#F0F2F5' }}>
      {Platform.OS !== 'web' && (
        <View style={styles.mobileHeader}>
          <TouchableOpacity style={styles.mobileBackBtn} onPress={() => router.push('/admin/materials')}>
            <Text style={styles.mobileBackIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.mobileHeaderTitle} numberOfLines={1}>{isEditing ? 'Edit Materi' : 'Tambah Materi'}</Text>
          <View style={{ width: 40 }} />
        </View>
      )}

      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.push('/admin/materials')}>
          <Text style={styles.backText}>← Kembali</Text>
        </TouchableOpacity>

        <Text style={styles.pageTitle}>{isEditing ? 'Edit Materi' : 'Tambah Materi Baru'}</Text>
>>>>>>> ef5f88b (first commit)

      <View style={styles.card}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Pilih Course *</Text>
          <View style={styles.pickerContainer}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexDirection: 'row' }}>
              {courses.map(course => (
                <TouchableOpacity 
                  key={course.id} 
                  style={[styles.matTag, courseId === course.id.toString() && styles.matTagActive]}
                  onPress={() => setCourseId(course.id.toString())}
                >
                  <Text style={[styles.matTagText, courseId === course.id.toString() && styles.matTagTextActive]}>
                    {course.title}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Judul Materi *</Text>
          <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Contoh: Pengenalan Dasar" />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Deskripsi Singkat</Text>
          <TextInput 
            style={[styles.input, styles.textArea]} 
            value={description} 
            onChangeText={setDescription} 
            placeholder="Apa yang akan dipelajari di modul ini?" 
            multiline 
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>URL Video YouTube</Text>
          <TextInput style={styles.input} value={videoUrl} onChangeText={setVideoUrl} placeholder="https://youtube.com/watch?v=..." />
        </View>

        <View style={styles.row}>
          <View style={[styles.inputGroup, { flex: 1, marginRight: 16 }]}>
            <Text style={styles.label}>Durasi (Menit) *</Text>
            <TextInput style={styles.input} value={duration} onChangeText={setDuration} keyboardType="numeric" placeholder="Contoh: 15" />
          </View>

          <View style={[styles.inputGroup, { flex: 1 }]}>
            <Text style={styles.label}>Urutan Tampil *</Text>
            <TextInput style={styles.input} value={orderIndex} onChangeText={setOrderIndex} keyboardType="numeric" placeholder="Contoh: 1" />
          </View>
        </View>

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave} disabled={saving}>
          <Text style={styles.saveBtnText}>{saving ? 'Menyimpan...' : 'Simpan Materi'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
<<<<<<< HEAD
=======
  </View>
>>>>>>> ef5f88b (first commit)
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F2F5' },
  contentContainer: { padding: 24, paddingBottom: 100 },
  backBtn: { marginBottom: 16 },
  backText: { color: '#8B4513', fontWeight: 'bold' },
  pageTitle: { fontSize: 24, fontWeight: 'bold', color: '#1E293B', marginBottom: 24 },
  card: { backgroundColor: '#FFF', padding: 24, borderRadius: 12, elevation: 2 },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#334155', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 8, padding: 12, fontSize: 15, color: '#1E293B', backgroundColor: '#F8FAFC' },
  textArea: { height: 100, textAlignVertical: 'top' },
  row: { flexDirection: 'row' },
  pickerContainer: { paddingVertical: 8 },
  matTag: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#F1F5F9', marginRight: 8, borderWidth: 1, borderColor: '#E2E8F0' },
  matTagActive: { backgroundColor: '#FEF3C7', borderColor: '#F59E0B' },
  matTagText: { color: '#475569', fontSize: 13, fontWeight: '500' },
  matTagTextActive: { color: '#92400E', fontWeight: 'bold' },
  saveBtn: { backgroundColor: '#8B4513', padding: 16, borderRadius: 8, alignItems: 'center', marginTop: 10 },
<<<<<<< HEAD
  saveBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 }
=======
  saveBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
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
