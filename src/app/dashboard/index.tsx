import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, useWindowDimensions, Platform, Alert } from 'react-native';
import { router } from 'expo-router';
import { supabase } from '../../lib/supabase';

const REQUIRED_DOCUMENTS = 10;

const showAlert = (title: string, msg: string) => {
  if (Platform.OS === 'web') {
    alert(`${title}\n${msg}`);
  } else {
    Alert.alert(title, msg);
  }
};

export default function DashboardIndex() {
  const { width } = useWindowDimensions();
  const isLargeScreen = width >= 768;

  const [userName, setUserName] = useState('');
  const [subscriptionEnd, setSubscriptionEnd] = useState<Date | null>(null);
  const [courseId, setCourseId] = useState<number | null>(null);
  const [courseName, setCourseName] = useState('');
  const [documentsCount, setDocumentsCount] = useState(0);
  const [approvedDocsCount, setApprovedDocsCount] = useState(0);
  const [completedMaterials, setCompletedMaterials] = useState<any[]>([]);
  const [nextMaterials, setNextMaterials] = useState<any[]>([]);
  const [materiProgress, setMateriProgress] = useState(0);
  const [docProgress, setDocProgress] = useState(0);
  const [overallProgress, setOverallProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const { data: authData, error: authError } = await supabase.auth.getUser();
      if (authError) {
        showAlert('Error', authError.message);
        setLoading(false);
        return;
      }
      if (!authData?.user) {
        setLoading(false);
        return;
      }

      const userId = authData.user.id;

      // 1. Fetch Profile
      const { data: profile, error: profileError } = await supabase.from('profiles').select('*').eq('id', userId).single();
      if (profileError) {
        showAlert('Error', 'Gagal memuat profil: ' + profileError.message);
        setLoading(false);
        return;
      }
      if (profile) {
        setUserName(profile.full_name);
        if (profile.subscription_end_date) setSubscriptionEnd(new Date(profile.subscription_end_date));
        if (profile.course_id) setCourseId(profile.course_id);
      }

      // 2. Fetch Course Name
      if (profile?.course_id) {
        const { data: course, error: courseError } = await supabase.from('courses').select('title').eq('id', profile.course_id).single();
        if (courseError) {
          showAlert('Error', 'Gagal memuat course: ' + courseError.message);
        }
        if (course) setCourseName(course.title);
      }

      // 3. Total Document Count (all uploaded)
      const { count: docsCount, error: docsError } = await supabase.from('documents').select('*', { count: 'exact', head: true }).eq('user_id', userId);
      if (docsError) {
        showAlert('Error', 'Gagal memuat dokumen: ' + docsError.message);
      }
      setDocumentsCount(docsCount || 0);

      // 4. Approved Document Count
      const { count: approvedCount, error: approvedError } = await supabase
        .from('documents')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId)
        .eq('status', 'approved');
      if (approvedError) {
        showAlert('Error', 'Gagal memuat status dokumen: ' + approvedError.message);
      }
      const approved = approvedCount || 0;
      setApprovedDocsCount(approved);

      // Calculate document progress
      const docProg = Math.round((approved / REQUIRED_DOCUMENTS) * 100);
      setDocProgress(Math.min(docProg, 100));

      // 5. Fetch Progress & Materials (NO status column on user_progress)
      const { data: materials, error: matsError } = await supabase.from('materials').select('*').eq('course_id', profile?.course_id || 0).order('order_index');
      if (matsError) {
        showAlert('Error', 'Gagal memuat materi: ' + matsError.message);
      }

      const { data: userProgress, error: progError } = await supabase
        .from('user_progress')
        .select('material_id')
        .eq('user_id', userId);
      if (progError) {
        showAlert('Error', 'Gagal memuat progress: ' + progError.message);
      }

      let matProg = 0;
      if (materials && userProgress) {
        const completedIds = userProgress.map(p => p.material_id);
        const completed = materials.filter(m => completedIds.includes(m.id));
        setCompletedMaterials(completed.slice(0, 3)); // show top 3

        const nextList = materials.filter(m => !completedIds.includes(m.id)).slice(0, 5);
        setNextMaterials(nextList);

        if (materials.length > 0) {
          matProg = Math.round((completed.length / materials.length) * 100);
          setMateriProgress(matProg);
        }
      }

      // Calculate overall progress (average of material progress and document progress)
      const combinedDocProg = Math.min(Math.round((approved / REQUIRED_DOCUMENTS) * 100), 100);
      const overall = Math.round((matProg + combinedDocProg) / 2);
      setOverallProgress(overall);

    } catch (err: any) {
      showAlert('Error', 'Terjadi kesalahan: ' + (err?.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  const getDaysRemaining = () => {
    if (!subscriptionEnd) return 0;
    const diff = subscriptionEnd.getTime() - new Date().getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 3600 * 24)));
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.pageTitle}>Beranda Dashboard</Text>
      
      <View style={styles.welcomeCard}>
        <View>
          <Text style={styles.welcomeTitle}>Halo, {loading ? '...' : userName}! 👋</Text>
          <Text style={styles.welcomeSubtitle}>Selamat datang di kelas {courseName || 'persiapan karir'} Anda.</Text>
        </View>
        <View style={styles.progressBadgeContainer}>
          <View style={styles.progressBadge}>
            <Text style={styles.progressText}>Materi: {materiProgress}%</Text>
          </View>
          <View style={styles.progressBadge}>
            <Text style={styles.progressText}>Dokumen: {docProgress}%</Text>
          </View>
          <View style={[styles.progressBadge, { backgroundColor: 'rgba(255,255,255,0.35)' }]}>
            <Text style={styles.progressText}>Total: {overallProgress}%</Text>
          </View>
        </View>
      </View>

      <View style={[styles.mainGrid, isLargeScreen && styles.mainGridLarge]}>
        {!courseId ? (
          <View style={{ flex: 1, backgroundColor: '#FFF', padding: 30, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 40, marginBottom: 16 }}>🎓</Text>
            <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 8, textAlign: 'center' }}>Anda Belum Memilih Program Course</Text>
            <Text style={{ fontSize: 15, color: '#666', textAlign: 'center', marginBottom: 24, maxWidth: 500 }}>
              Akun Anda telah terdaftar, namun Anda belum mendaftar di program course manapun. Silakan pilih program course yang ingin Anda ikuti untuk memulai proses pembelajaran.
            </Text>
            <TouchableOpacity style={{ backgroundColor: '#8B4513', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8 }} onPress={() => router.push('/register')}>
              <Text style={{ color: '#FFF', fontWeight: 'bold', fontSize: 15 }}>Pilih Course Sekarang</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <View style={styles.leftCol}>
              {documentsCount < 10 && (
                <View style={styles.alertCard}>
                  <View style={styles.alertHeader}>
                    <Text style={styles.alertIcon}>⚠️</Text>
                    <Text style={styles.alertTitle}>Persyaratan Dokumen Belum Lengkap</Text>
                  </View>
                  <Text style={styles.alertDesc}>
                    Anda baru mengunggah {documentsCount} dari 10 dokumen persyaratan. Segera lengkapi agar proses sertifikasi tidak terhambat.
                  </Text>
                  <TouchableOpacity style={styles.alertBtn} onPress={() => router.push('/dashboard/upload-documents')}>
                    <Text style={styles.alertBtnText}>Lengkapi Dokumen</Text>
                  </TouchableOpacity>
                </View>
              )}

              {/* Document Progress Section */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Progres Dokumen</Text>
                <View style={styles.progressBarContainer}>
                  <View style={[styles.progressBarFill, { width: `${docProgress}%` }]} />
                </View>
                <Text style={styles.progressBarLabel}>
                  {approvedDocsCount} dari {REQUIRED_DOCUMENTS} dokumen disetujui ({docProgress}%)
                </Text>
              </View>

              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Materi Selanjutnya</Text>
                {nextMaterials.length > 0 ? (
                  <View style={{ gap: 12 }}>
                    {nextMaterials.map((mat) => (
                      <View key={mat.id} style={styles.materialCard}>
                        <View style={styles.materialIcon}><Text>📚</Text></View>
                        <View style={styles.materialInfo}>
                          <Text style={styles.materialTitle}>Modul {mat.order_index}: {mat.title}</Text>
                          <Text style={styles.materialDesc}>Belum dipelajari</Text>
                        </View>
                        <TouchableOpacity style={styles.materialBtn} onPress={() => router.push(`/dashboard/materials/${mat.id}`)}>
                          <Text style={styles.materialBtnText}>Mulai</Text>
                        </TouchableOpacity>
                      </View>
                    ))}
                  </View>
                ) : (
                  <Text style={{ color: '#888', fontStyle: 'italic' }}>Anda telah menyelesaikan semua materi!</Text>
                )}
              </View>
            </View>

            <View style={styles.rightCol}>
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>Materi Selesai</Text>
                  <TouchableOpacity onPress={() => router.push('/dashboard/materials')}>
                    <Text style={styles.viewAllText}>Lihat Semua</Text>
                  </TouchableOpacity>
                </View>

                {completedMaterials.length === 0 ? (
                  <Text style={{ color: '#888', fontStyle: 'italic', marginBottom: 10 }}>Belum ada materi selesai.</Text>
                ) : (
                  completedMaterials.map(mat => (
                    <View key={mat.id} style={styles.materialCardDone}>
                      <View style={styles.materialIconDone}><Text>✅</Text></View>
                      <View style={styles.materialInfo}>
                        <Text style={styles.materialTitleDone}>Modul {mat.order_index}: {mat.title}</Text>
                        <Text style={styles.materialDescDone}>Selesai dipelajari</Text>
                      </View>
                      <TouchableOpacity onPress={() => router.push(`/dashboard/materials/${mat.id}`)}>
                        <Text style={styles.reviewText}>Ulas</Text>
                      </TouchableOpacity>
                    </View>
                  ))
                )}
              </View>
              
              <View style={styles.renewalCard}>
                <Text style={styles.renewalTitle}>Masa Aktif Course</Text>
                <Text style={styles.renewalDesc}>
                  {subscriptionEnd 
                    ? `Akses Anda berlaku hingga ${subscriptionEnd.toLocaleDateString('id-ID')} (${getDaysRemaining()} hari tersisa).` 
                    : 'Akses selamanya (lifetime).'}
                </Text>
                <TouchableOpacity style={styles.renewalBtn} onPress={() => router.push('/checkout')}>
                  <Text style={styles.renewalBtnText}>Perpanjang Akses (1 Tahun)</Text>
                </TouchableOpacity>
              </View>
            </View>
          </>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  contentContainer: {
    padding: 24,
    paddingBottom: 100, // For bottom nav on mobile
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2A1711',
    marginBottom: 20,
  },
  welcomeCard: {
    backgroundColor: '#8B4513',
    padding: 24,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    flexWrap: 'wrap',
    gap: 16,
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: '#FCE8DB',
  },
  progressBadgeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  progressBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  progressText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  mainGrid: {
    flexDirection: 'column',
    gap: 24,
  },
  mainGridLarge: {
    flexDirection: 'row',
  },
  leftCol: {
    flex: 2,
    gap: 24,
  },
  rightCol: {
    flex: 1.5,
    gap: 24,
  },
  alertCard: {
    backgroundColor: '#FFF3CD',
    borderWidth: 1,
    borderColor: '#FFEEBA',
    borderRadius: 12,
    padding: 20,
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  alertIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#856404',
  },
  alertDesc: {
    fontSize: 14,
    color: '#856404',
    marginBottom: 16,
    lineHeight: 20,
  },
  alertBtn: {
    backgroundColor: '#856404',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  alertBtnText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  section: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  viewAllText: {
    color: '#8B4513',
    fontSize: 14,
    fontWeight: '500',
  },
  progressBarContainer: {
    height: 12,
    backgroundColor: '#EFEFEF',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#8B4513',
    borderRadius: 6,
  },
  progressBarLabel: {
    fontSize: 13,
    color: '#666',
  },
  materialCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: '#EFEFEF',
    borderRadius: 8,
  },
  materialCardDone: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EFEFEF',
  },
  materialIcon: {
    width: 40,
    height: 40,
    backgroundColor: '#FFF0E6',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  materialIconDone: {
    width: 40,
    height: 40,
    backgroundColor: '#E8F5E9',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  materialInfo: {
    flex: 1,
  },
  materialTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  materialTitleDone: {
    fontSize: 15,
    fontWeight: '600',
    color: '#555',
    marginBottom: 4,
  },
  materialDesc: {
    fontSize: 13,
    color: '#8B4513',
  },
  materialDescDone: {
    fontSize: 13,
    color: '#888',
  },
  materialBtn: {
    backgroundColor: '#8B4513',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  materialBtnText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: 'bold',
  },
  reviewText: {
    color: '#8B4513',
    fontWeight: '600',
    fontSize: 14,
  },
  renewalCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    borderLeftWidth: 4,
    borderLeftColor: '#8B4513',
  },
  renewalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  renewalDesc: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  renewalBtn: {
    borderWidth: 1,
    borderColor: '#8B4513',
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 6,
  },
  renewalBtnText: {
    color: '#8B4513',
    fontWeight: 'bold',
    fontSize: 14,
  }
});
