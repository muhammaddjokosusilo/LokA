import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Platform, Alert } from 'react-native';
import { supabase } from '../../lib/supabase';

type UserProfile = {
  id: string;
  full_name: string;
  email: string;
  role: string;
  is_active: boolean;
  subscription_end_date: string;
};

export default function AdminUsers() {
  const [search, setSearch] = useState('');
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    const { data, error } = await supabase.from('profiles').select('*').order('created_at', { ascending: false });
    if (data) setUsers(data as UserProfile[]);
    setLoading(false);
  };

  const toggleActive = async (id: string, currentStatus: boolean) => {
    const { error } = await supabase.from('profiles').update({ is_active: !currentStatus }).eq('id', id);
    if (!error) fetchUsers();
  };

  const extendSubscription = async (id: string) => {
    const nextYear = new Date();
    nextYear.setFullYear(nextYear.getFullYear() + 1);
    
    const action = async () => {
      const { error } = await supabase.from('profiles').update({ subscription_end_date: nextYear.toISOString(), is_active: true }).eq('id', id);
      if (!error) {
        if (Platform.OS === 'web') alert('Langganan diperpanjang 1 tahun!');
        fetchUsers();
      }
    };

    if (Platform.OS === 'web') {
      if (window.confirm('Perpanjang masa aktif siswa ini selama 1 tahun dari sekarang?')) action();
    } else {
      Alert.alert('Konfirmasi', 'Perpanjang masa aktif siswa ini selama 1 tahun dari sekarang?', [
        { text: 'Batal', style: 'cancel' },
        { text: 'Perpanjang', onPress: action }
      ]);
    }
  };

  const filteredUsers = users.filter(u => 
    u.full_name?.toLowerCase().includes(search.toLowerCase()) || 
    u.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.pageTitle}>Manajemen Siswa</Text>
      <Text style={styles.pageSubtitle}>Kelola akun pengguna, hak akses, dan masa aktif langganan secara langsung.</Text>

      <View style={styles.card}>
        <View style={styles.headerControls}>
          <TextInput 
            style={styles.searchInput} 
            placeholder="Cari siswa berdasarkan nama atau email..." 
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.th, { flex: 2 }]}>Siswa</Text>
            <Text style={[styles.th, { flex: 1 }]}>Role</Text>
            <Text style={[styles.th, { flex: 1 }]}>Status</Text>
            <Text style={[styles.th, { flex: 1.5 }]}>Masa Aktif</Text>
            <Text style={[styles.th, { flex: 1, textAlign: 'center' }]}>Aksi</Text>
          </View>
          
          {loading ? (
            <Text style={{ padding: 20, textAlign: 'center', color: '#64748B' }}>Memuat data...</Text>
          ) : filteredUsers.length === 0 ? (
             <Text style={{ padding: 20, textAlign: 'center', color: '#64748B' }}>Tidak ada pengguna ditemukan.</Text>
          ) : (
            filteredUsers.map(user => (
              <View key={user.id} style={styles.tableRow}>
                <View style={[styles.td, { flex: 2 }]}>
                  <Text style={styles.userName}>{user.full_name}</Text>
                  <Text style={styles.userEmail}>{user.email}</Text>
                </View>
                <View style={[styles.td, { flex: 1 }]}>
                  <Text style={styles.roleTag}>{user.role.toUpperCase()}</Text>
                </View>
                <View style={[styles.td, { flex: 1 }]}>
                  <TouchableOpacity onPress={() => toggleActive(user.id, user.is_active)}>
                    <Text style={[styles.statusBadge, user.is_active ? styles.statusActive : styles.statusInactive]}>
                      {user.is_active ? 'Aktif' : 'Nonaktif'}
                    </Text>
                  </TouchableOpacity>
                </View>
                <View style={[styles.td, { flex: 1.5 }]}>
                  <Text style={styles.tdText}>
                    {user.subscription_end_date ? new Date(user.subscription_end_date).toLocaleDateString('id-ID') : '-'}
                  </Text>
                </View>
                <View style={[styles.actionCell, { flex: 1 }]}>
                  <TouchableOpacity style={styles.editBtn} onPress={() => extendSubscription(user.id)}>
                    <Text style={styles.editBtnText}>+ 1 Thn</Text>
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
  pageTitle: { fontSize: 24, fontWeight: 'bold', color: '#1E293B', marginBottom: 8 },
  pageSubtitle: { fontSize: 14, color: '#64748B', marginBottom: 24 },
  card: { backgroundColor: '#FFF', borderRadius: 12, elevation: 2, overflow: 'hidden' },
  headerControls: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  searchInput: { backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 8, padding: 12, fontSize: 14, color: '#334155' },
  table: { width: '100%' },
  tableHeader: { flexDirection: 'row', backgroundColor: '#F8FAFC', paddingVertical: 12, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  th: { fontSize: 13, fontWeight: 'bold', color: '#64748B', textTransform: 'uppercase' },
  tableRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  td: { justifyContent: 'center' },
  userName: { fontSize: 15, fontWeight: 'bold', color: '#1E293B', marginBottom: 4 },
  userEmail: { fontSize: 13, color: '#64748B' },
  roleTag: { backgroundColor: '#F1F5F9', color: '#475569', paddingVertical: 4, paddingHorizontal: 8, borderRadius: 4, fontSize: 11, fontWeight: 'bold', alignSelf: 'flex-start' },
  statusBadge: { paddingVertical: 4, paddingHorizontal: 8, borderRadius: 12, fontSize: 11, fontWeight: 'bold', alignSelf: 'flex-start' },
  statusActive: { backgroundColor: '#DCFCE7', color: '#166534' },
  statusInactive: { backgroundColor: '#FEE2E2', color: '#991B1B' },
  tdText: { fontSize: 14, color: '#334155' },
  actionCell: { alignItems: 'center', justifyContent: 'center' },
  editBtn: { backgroundColor: '#FEF3C7', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 4, borderWidth: 1, borderColor: '#F59E0B' },
  editBtnText: { color: '#92400E', fontSize: 12, fontWeight: 'bold' }
});
