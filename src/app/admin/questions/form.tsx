import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert, Platform } from 'react-native';
import { supabase } from '../../../lib/supabase';
import { router, useLocalSearchParams } from 'expo-router';

type Course = {
  id: number;
  title: string;
};

type Material = {
  id: number;
  title: string;
  course_id: number;
};

export default function QuestionForm() {
  const { id } = useLocalSearchParams();
  const isEditing = !!id;

  const [text, setText] = useState('');
  const [materials, setMaterials] = useState<Material[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCourseId, setSelectedCourseId] = useState<string>('');
  const [materialId, setMaterialId] = useState<string>('');
  const [options, setOptions] = useState([
    { text: '', isCorrect: true },
    { text: '', isCorrect: false },
    { text: '', isCorrect: false },
    { text: '', isCorrect: false }
  ]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchCoursesAndMaterials();
    if (isEditing) {
      fetchQuestion();
    }
  }, [id]);

  const fetchCoursesAndMaterials = async () => {
    const { data: coursesData } = await supabase.from('courses').select('id, title').order('id');
    if (coursesData) setCourses(coursesData);

    const { data: materialsData } = await supabase.from('materials').select('id, title, course_id').order('order_index');
    if (materialsData) setMaterials(materialsData);
  };

  const fetchQuestion = async () => {
    const { data: qData } = await supabase.from('questions').select('*, materials(course_id)').eq('id', id).single();
    if (qData) {
      setText(qData.text);
      if (qData.material_id) setMaterialId(qData.material_id.toString());
      if (qData.materials?.course_id) setSelectedCourseId(qData.materials.course_id.toString());
      
      const { data: optData } = await supabase.from('options').select('*').eq('question_id', id).order('id');
      if (optData && optData.length > 0) {
        setOptions(optData.map(o => ({
          text: o.text,
          isCorrect: o.is_correct
        })));
      }
    }
  };

  const filteredMaterials = selectedCourseId 
    ? materials.filter(m => m.course_id.toString() === selectedCourseId)
    : materials;

  const handleSave = async () => {
    if (!text || !materialId) {
      const msg = 'Pilih materi dan masukkan teks soal.';
      if (Platform.OS === 'web') alert(msg); else Alert.alert('Error', msg);
      return;
    }

    if (options.some(opt => !opt.text)) {
      const msg = 'Harap isi semua pilihan jawaban.';
      if (Platform.OS === 'web') alert(msg); else Alert.alert('Error', msg);
      return;
    }

    if (!options.some(opt => opt.isCorrect)) {
      const msg = 'Tentukan satu jawaban yang benar.';
      if (Platform.OS === 'web') alert(msg); else Alert.alert('Error', msg);
      return;
    }

    setSaving(true);
    try {
      let questionId = id;
      
      if (isEditing) {
        await supabase.from('questions').update({ text, material_id: parseInt(materialId) }).eq('id', id);
        await supabase.from('options').delete().eq('question_id', id);
      } else {
        const { data } = await supabase.from('questions').insert([{ text, material_id: parseInt(materialId) }]).select().single();
        if (data) questionId = data.id;
      }

      const optionsPayload = options.map(opt => ({
        question_id: questionId,
        text: opt.text,
        is_correct: opt.isCorrect
      }));

      await supabase.from('options').insert(optionsPayload);
      router.back();
    } catch (error) {
      console.error(error);
    }
    setSaving(false);
  };

  return (
<<<<<<< HEAD
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backText}>← Kembali</Text>
      </TouchableOpacity>

      <Text style={styles.pageTitle}>{isEditing ? 'Edit Soal' : 'Tambah Soal Baru'}</Text>
=======
    <View style={{ flex: 1, backgroundColor: '#F0F2F5' }}>
      {Platform.OS !== 'web' && (
        <View style={styles.mobileHeader}>
          <TouchableOpacity style={styles.mobileBackBtn} onPress={() => router.push('/admin/questions')}>
            <Text style={styles.mobileBackIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.mobileHeaderTitle} numberOfLines={1}>{isEditing ? 'Edit Soal' : 'Tambah Soal'}</Text>
          <View style={{ width: 40 }} />
        </View>
      )}

      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.push('/admin/questions')}>
          <Text style={styles.backText}>← Kembali</Text>
        </TouchableOpacity>

        <Text style={styles.pageTitle}>{isEditing ? 'Edit Soal' : 'Tambah Soal Baru'}</Text>
>>>>>>> ef5f88b (first commit)

      <View style={styles.card}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Filter Course</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexDirection: 'row', marginBottom: 12 }}>
            <TouchableOpacity 
              style={[styles.matTag, selectedCourseId === '' && styles.matTagActive]}
              onPress={() => setSelectedCourseId('')}
            >
              <Text style={[styles.matTagText, selectedCourseId === '' && styles.matTagTextActive]}>Semua Course</Text>
            </TouchableOpacity>
            {courses.map(course => (
              <TouchableOpacity 
                key={course.id} 
                style={[styles.matTag, selectedCourseId === course.id.toString() && styles.matTagActive]}
                onPress={() => setSelectedCourseId(course.id.toString())}
              >
                <Text style={[styles.matTagText, selectedCourseId === course.id.toString() && styles.matTagTextActive]}>{course.title}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={styles.label}>Pilih Materi Terkait *</Text>
          {filteredMaterials.length === 0 ? (
            <Text style={{ fontStyle: 'italic', color: '#888' }}>Tidak ada materi di course ini.</Text>
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexDirection: 'row' }}>
              {filteredMaterials.map(mat => (
                <TouchableOpacity 
                  key={mat.id} 
                  style={[styles.matTag, materialId === mat.id.toString() && styles.matTagActive]}
                  onPress={() => setMaterialId(mat.id.toString())}
                >
                  <Text style={[styles.matTagText, materialId === mat.id.toString() && styles.matTagTextActive]}>
                    {mat.title}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Pertanyaan *</Text>
          <TextInput 
            style={[styles.input, styles.textArea]} 
            value={text} 
            onChangeText={setText} 
            placeholder="Tuliskan pertanyaan di sini..." 
            multiline 
          />
        </View>

        <Text style={styles.label}>Pilihan Jawaban (Pilih salah satu sebagai jawaban benar)</Text>
        <View style={styles.optionsContainer}>
          {options.map((opt, index) => (
            <View key={index} style={styles.optionRow}>
              <TouchableOpacity 
                style={[styles.radioBtn, opt.isCorrect && styles.radioBtnActive]}
                onPress={() => {
                  const newOpts = options.map((o, i) => ({ ...o, isCorrect: i === index }));
                  setOptions(newOpts);
                }}
              >
                {opt.isCorrect && <View style={styles.radioInner} />}
              </TouchableOpacity>
              <TextInput 
                style={[styles.input, { flex: 1, backgroundColor: opt.isCorrect ? '#F0FDF4' : '#F8FAFC', borderColor: opt.isCorrect ? '#22C55E' : '#E2E8F0' }]} 
                value={opt.text} 
                onChangeText={(val) => {
                  const newOpts = [...options];
                  newOpts[index].text = val;
                  setOptions(newOpts);
                }} 
                placeholder={`Pilihan ${String.fromCharCode(65 + index)}`} 
              />
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave} disabled={saving}>
          <Text style={styles.saveBtnText}>{saving ? 'Menyimpan...' : 'Simpan Soal'}</Text>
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
  matTag: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#F1F5F9', marginRight: 8, borderWidth: 1, borderColor: '#E2E8F0' },
  matTagActive: { backgroundColor: '#FEF3C7', borderColor: '#F59E0B' },
  matTagText: { color: '#475569', fontSize: 13, fontWeight: '500' },
  matTagTextActive: { color: '#92400E', fontWeight: 'bold' },
  optionsContainer: { marginTop: 10, marginBottom: 24 },
  optionRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12, gap: 12 },
  radioBtn: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: '#CBD5E1', justifyContent: 'center', alignItems: 'center' },
  radioBtnActive: { borderColor: '#22C55E' },
  radioInner: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#22C55E' },
  saveBtn: { backgroundColor: '#8B4513', padding: 16, borderRadius: 8, alignItems: 'center' },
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
