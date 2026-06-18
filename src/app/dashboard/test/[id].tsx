import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, useWindowDimensions, ActivityIndicator, Alert, Platform } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { supabase } from '../../../lib/supabase';

type Option = {
  id: number;
  text: string;
  is_correct: boolean;
};

type Question = {
  id: number;
  text: string;
  options: Option[];
};

export default function TestOnline() {
  const { id } = useLocalSearchParams();
  const { width } = useWindowDimensions();
  const isLargeScreen = width >= 768;

  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQuestions();
  }, [id]);

  const fetchQuestions = async () => {
    setLoading(true);
    const { data: qData } = await supabase.from('questions').select('id, text').eq('material_id', id);
    if (qData && qData.length > 0) {
      const qIds = qData.map((q: any) => q.id);
      const { data: oData } = await supabase.from('options').select('*').in('question_id', qIds);
      
      const formatted = qData.map((q: any) => ({
        ...q,
        options: oData?.filter((o: any) => o.question_id === q.id) || []
      }));
      setQuestions(formatted);
    }
    setLoading(false);
  };

  const handleSelect = (questionId: number, optionId: number) => {
    if (!submitted) {
      setAnswers(prev => ({ ...prev, [questionId]: optionId }));
    }
  };

  const handleSubmit = async () => {
    // Hitung skor
    let correctCount = 0;
    questions.forEach(q => {
      const selectedOptionId = answers[q.id];
      const selectedOption = q.options.find(o => o.id === selectedOptionId);
      if (selectedOption?.is_correct) correctCount++;
    });

    const finalScore = Math.round((correctCount / questions.length) * 100);
    const isPassed = finalScore >= 90;
    setScore(finalScore);
    setSubmitted(true);

    try {
      const { data: authData } = await supabase.auth.getUser();
      if (authData?.user) {
        const userId = authData.user.id;
        
        // Simpan Hasil Test
        await supabase.from('user_test_results').insert([{
          user_id: userId,
          material_id: parseInt(id as string),
          score: finalScore,
          is_passed: isPassed
        }]);

        // Update Progress jika lulus
        if (isPassed) {
          const { data: existingProgress } = await supabase.from('user_progress')
            .select('id')
            .eq('user_id', userId)
            .eq('material_id', id)
            .single();

          if (!existingProgress) {
            await supabase.from('user_progress').insert([{
              user_id: userId,
              material_id: parseInt(id as string)
            }]);
          }
        }
      }
    } catch (error: any) {
      if (Platform.OS === 'web') alert(`Terjadi kesalahan: ${error.message}`);
      else Alert.alert('Error', error.message);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#8B4513" />
      </View>
    );
  }

  if (questions.length === 0) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ fontSize: 16, color: '#555', marginBottom: 20 }}>Soal belum tersedia untuk materi ini.</Text>
        <TouchableOpacity style={styles.primaryBtn} onPress={() => router.back()}>
          <Text style={styles.primaryBtnText}>Kembali</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (submitted) {
    return (
      <View style={styles.container}>
        <View style={styles.resultCard}>
          <Text style={styles.resultIcon}>{score >= 90 ? '🎉' : '📚'}</Text>
          <Text style={styles.resultTitle}>Test Selesai!</Text>
          <Text style={styles.resultDesc}>
            Skor Anda: <Text style={{ fontWeight: 'bold', color: score >= 90 ? '#4CAF50' : '#F44336' }}>{score}</Text> / 100
          </Text>
          <Text style={{ textAlign: 'center', marginBottom: 20, color: '#555', lineHeight: 22 }}>
            {score >= 90 ? 'Selamat! Anda lulus dan dapat melanjutkan ke materi berikutnya.' : 'Anda belum mencapai nilai kelulusan minimum (90). Silakan ulas materi kembali.'}
          </Text>
          <TouchableOpacity 
            style={styles.primaryBtn} 
            onPress={() => router.replace('/dashboard/materials')}
          >
            <Text style={styles.primaryBtnText}>Kembali ke Daftar Materi</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
<<<<<<< HEAD
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backText}>← Kembali ke Materi</Text>
      </TouchableOpacity>

      <View style={styles.header}>
        <View>
          <Text style={styles.badge}>Modul {id}</Text>
          <Text style={styles.title}>Test Online</Text>
        </View>
      </View>

      <View style={[styles.mainLayout, isLargeScreen && styles.mainLayoutLarge]}>
        {questions.map((q, index) => (
          <View key={q.id} style={styles.questionCard}>
            <Text style={styles.questionNum}>Pertanyaan {index + 1} dari {questions.length}</Text>
            <Text style={styles.questionText}>{q.text}</Text>
            
            <View style={styles.optionsList}>
              {q.options.map(opt => (
                <TouchableOpacity 
                  key={opt.id} 
                  style={[styles.optionItem, answers[q.id] === opt.id && styles.optionItemActive]}
                  onPress={() => handleSelect(q.id, opt.id)}
                >
                  <View style={[styles.radioOuter, answers[q.id] === opt.id && styles.radioOuterActive]}>
                    {answers[q.id] === opt.id && <View style={styles.radioInner} />}
                  </View>
                  <Text style={[styles.optionText, answers[q.id] === opt.id && styles.optionTextActive]}>
                    {opt.text}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        <TouchableOpacity 
          style={[styles.submitBtn, Object.keys(answers).length !== questions.length && styles.submitBtnDisabled]}
          disabled={Object.keys(answers).length !== questions.length}
          onPress={handleSubmit}
        >
          <Text style={styles.submitBtnText}>Kirim Jawaban</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
=======
    <View style={{ flex: 1, backgroundColor: '#F5F7FA' }}>
      {Platform.OS !== 'web' && (
        <View style={styles.mobileHeader}>
          <TouchableOpacity style={styles.mobileBackBtn} onPress={() => router.push(`/dashboard/materials/${id}`)}>
            <Text style={styles.mobileBackIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.mobileHeaderTitle} numberOfLines={1}>Test Online</Text>
          <View style={{ width: 40 }} />
        </View>
      )}

      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.push(`/dashboard/materials/${id}`)}>
          <Text style={styles.backText}>← Kembali ke Materi</Text>
        </TouchableOpacity>

        <View style={styles.header}>
          <View>
            <Text style={styles.badge}>Modul {id}</Text>
            <Text style={styles.title}>Test Online</Text>
          </View>
        </View>

        <View style={[styles.mainLayout, isLargeScreen && styles.mainLayoutLarge]}>
          {questions.map((q, index) => (
            <View key={q.id} style={styles.questionCard}>
              <Text style={styles.questionNum}>Pertanyaan {index + 1} dari {questions.length}</Text>
              <Text style={styles.questionText}>{q.text}</Text>
              
              <View style={styles.optionsList}>
                {q.options.map(opt => (
                  <TouchableOpacity 
                    key={opt.id} 
                    style={[styles.optionItem, answers[q.id] === opt.id && styles.optionItemActive]}
                    onPress={() => handleSelect(q.id, opt.id)}
                  >
                    <View style={[styles.radioOuter, answers[q.id] === opt.id && styles.radioOuterActive]}>
                      {answers[q.id] === opt.id && <View style={styles.radioInner} />}
                    </View>
                    <Text style={[styles.optionText, answers[q.id] === opt.id && styles.optionTextActive]}>
                      {opt.text}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ))}

          <TouchableOpacity 
            style={[styles.submitBtn, Object.keys(answers).length !== questions.length && styles.submitBtnDisabled]}
            disabled={Object.keys(answers).length !== questions.length}
            onPress={handleSubmit}
          >
            <Text style={styles.submitBtnText}>Kirim Jawaban</Text>
          </TouchableOpacity>
        </View>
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
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 },
  badge: { fontSize: 14, color: '#8B4513', fontWeight: 'bold', marginBottom: 8 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#2A1711' },
  mainLayout: { flexDirection: 'column', width: '100%', maxWidth: 800 },
  mainLayoutLarge: { alignSelf: 'flex-start' },
  questionCard: { backgroundColor: '#FFF', padding: 24, borderRadius: 12, marginBottom: 20, elevation: 3 },
  questionNum: { fontSize: 13, color: '#888', marginBottom: 8, fontWeight: '600' },
  questionText: { fontSize: 18, color: '#333', fontWeight: 'bold', marginBottom: 20, lineHeight: 26 },
  optionsList: { gap: 12 },
  optionItem: { flexDirection: 'row', alignItems: 'center', padding: 16, borderWidth: 1, borderColor: '#DDD', borderRadius: 8, backgroundColor: '#FAFAFA' },
  optionItemActive: { borderColor: '#8B4513', backgroundColor: '#FFF8F0' },
  radioOuter: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: '#CCC', marginRight: 16, justifyContent: 'center', alignItems: 'center' },
  radioOuterActive: { borderColor: '#8B4513' },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#8B4513' },
  optionText: { fontSize: 15, color: '#555', flex: 1 },
  optionTextActive: { color: '#8B4513', fontWeight: '600' },
  submitBtn: { backgroundColor: '#8B4513', paddingVertical: 16, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  submitBtnDisabled: { backgroundColor: '#CCC' },
  submitBtnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  resultCard: { alignSelf: 'center', marginTop: 100, backgroundColor: '#FFF', padding: 40, borderRadius: 12, alignItems: 'center', maxWidth: 500, width: '90%', elevation: 4 },
  resultIcon: { fontSize: 60, marginBottom: 20 },
  resultTitle: { fontSize: 24, fontWeight: 'bold', color: '#2A1711', marginBottom: 12 },
  resultDesc: { fontSize: 16, color: '#555', textAlign: 'center', marginBottom: 10 },
  primaryBtn: { backgroundColor: '#8B4513', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8 },
<<<<<<< HEAD
  primaryBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 15 }
=======
  primaryBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 15 },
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
