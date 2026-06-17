import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { router } from 'expo-router';
import { supabase } from '../../lib/supabase';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalRevenue: 0,
    pendingPayments: 0,
    totalMaterials: 0
  });
  const [recentUsers, setRecentUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // 1. Get total users
      const { count: usersCount } = await supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true })
        .eq('role', 'user');

      // 2. Get total revenue
      const { data: payments } = await supabase
        .from('payments')
        .select('amount')
        .eq('status', 'approved');
      const revenue = payments ? payments.reduce((sum, p) => sum + Number(p.amount), 0) : 0;

      // 3. Get pending payments
      const { count: pendingCount } = await supabase
        .from('payments')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'pending');

      // 4. Get total materials
      const { count: materialsCount } = await supabase
        .from('materials')
        .select('*', { count: 'exact', head: true });

      // 5. Get recent users
      const { data: recent } = await supabase
        .from('profiles')
        .select('id, full_name, email, is_active, created_at')
        .eq('role', 'user')
        .order('created_at', { ascending: false })
        .limit(5);

      setStats({
        totalUsers: usersCount || 0,
        totalRevenue: revenue,
        pendingPayments: pendingCount || 0,
        totalMaterials: materialsCount || 0
      });
      if (recent) setRecentUsers(recent);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.pageTitle}>Dashboard Ikhtisar</Text>
      <Text style={styles.pageSubtitle}>Pantau performa dan aktivitas platform LokA secara real-time.</Text>

      {/* Stats Cards */}
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>👥</Text>
          <Text style={styles.statValue}>{loading ? '...' : stats.totalUsers.toLocaleString('id-ID')}</Text>
          <Text style={styles.statLabel}>Total Siswa</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>💰</Text>
          <Text style={styles.statValue}>{loading ? '...' : `Rp ${(stats.totalRevenue/1000000).toFixed(1)}Jt`}</Text>
          <Text style={styles.statLabel}>Total Pendapatan</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>⏳</Text>
          <Text style={styles.statValue}>{loading ? '...' : stats.pendingPayments.toLocaleString('id-ID')}</Text>
          <Text style={styles.statLabel}>Menunggu Verifikasi</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>📚</Text>
          <Text style={styles.statValue}>{loading ? '...' : stats.totalMaterials.toLocaleString('id-ID')}</Text>
          <Text style={styles.statLabel}>Total Modul Materi</Text>
        </View>
      </View>

      {/* Recent Activity Table */}
      <View style={styles.tableCard}>
        <View style={styles.tableHeaderSection}>
          <Text style={styles.tableTitle}>Siswa Baru Terdaftar</Text>
          <TouchableOpacity onPress={() => router.push('/admin/users')}>
            <Text style={styles.viewAllText}>Lihat Semua</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.th, { flex: 2 }]}>Nama</Text>
            <Text style={[styles.th, { flex: 1 }]}>Tanggal Daftar</Text>
            <Text style={[styles.th, { flex: 1 }]}>Status Akun</Text>
          </View>
          
          {loading ? (
             <Text style={{ padding: 20, textAlign: 'center', color: '#888' }}>Memuat data...</Text>
          ) : recentUsers.length === 0 ? (
             <Text style={{ padding: 20, textAlign: 'center', color: '#888' }}>Belum ada pendaftar.</Text>
          ) : (
            recentUsers.map(user => (
              <View key={user.id} style={styles.tableRow}>
                <View style={[styles.td, { flex: 2 }]}>
                  <Text style={styles.userName}>{user.full_name}</Text>
                  <Text style={styles.userEmail}>{user.email}</Text>
                </View>
                <View style={[styles.td, { flex: 1 }]}>
                  <Text style={styles.tdText}>{new Date(user.created_at).toLocaleDateString('id-ID')}</Text>
                </View>
                <View style={[styles.td, { flex: 1 }]}>
                  <Text style={[styles.statusBadge, user.is_active ? styles.statusActive : styles.statusInactive]}>
                    {user.is_active ? 'Aktif' : 'Nonaktif'}
                  </Text>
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
  pageTitle: { fontSize: 24, fontWeight: 'bold', color: '#1E293B', marginBottom: 8 },
  pageSubtitle: { fontSize: 14, color: '#64748B', marginBottom: 24 },
  statsGrid: {
    flexDirection: Platform.OS === 'web' ? 'row' : 'column',
    gap: 16,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    minWidth: 200,
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  statIcon: {
    fontSize: 28,
    marginBottom: 12,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#64748B',
  },
  recentSection: {
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 16,
  },
  tableCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  tableHeaderSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  tableTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  viewAllText: {
    fontSize: 14,
    color: '#2563EB',
    fontWeight: '600',
  },
  table: {
    width: '100%',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#F8FAFC',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  th: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#64748B',
    textTransform: 'uppercase',
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  td: {
    justifyContent: 'center',
  },
  userName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 13,
    color: '#64748B',
  },
  tdText: {
    fontSize: 14,
    color: '#334155',
  },
  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
    fontSize: 11,
    fontWeight: 'bold',
    alignSelf: 'flex-start',
    textAlign: 'center',
  },
  statusActive: {
    backgroundColor: '#DCFCE7',
    color: '#166534',
  },
  statusInactive: {
    backgroundColor: '#FEE2E2',
    color: '#991B1B',
  }
});
