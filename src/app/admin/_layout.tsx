import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useWindowDimensions, Platform } from 'react-native';
import { Slot, useRouter, usePathname } from 'expo-router';
import { supabase } from '../../lib/supabase';

export default function AdminLayout() {
  const { width } = useWindowDimensions();
  const isLargeScreen = width >= 768;
  const router = useRouter();
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: '📊' },
    { name: 'Materi', path: '/admin/materials', icon: '📚' },
    { name: 'Soal', path: '/admin/questions', icon: '❓' },
    { name: 'Pembayaran', path: '/admin/payments', icon: '💰' },
    { name: 'Dokumen', path: '/admin/documents', icon: '📁' },
    { name: 'Siswa', path: '/admin/users', icon: '👥' },
  ];

  const NavLinks = () => (
    <>
      {navItems.map(item => {
        const isActive = pathname === item.path || (pathname.startsWith(item.path) && item.path !== '/admin');
        return (
          <TouchableOpacity 
            key={item.path} 
            style={[
              isLargeScreen ? styles.navItemSidebar : styles.navItemBottom, 
              isActive && (isLargeScreen ? styles.navItemActiveSidebar : styles.navItemActiveBottom)
            ]}
            onPress={() => router.push(item.path as any)}
          >
            <Text style={[styles.navIcon, isActive && styles.navIconActive]}>{item.icon}</Text>
            {isLargeScreen ? (
              <Text style={[styles.navTextSidebar, isActive && styles.navTextActiveSidebar]}>{item.name}</Text>
            ) : (
              <Text style={[styles.navTextBottom, isActive && styles.navTextActiveBottom]}>{item.name}</Text>
            )}
          </TouchableOpacity>
        )
      })}
      {isLargeScreen && <View style={{ flex: 1 }} />}
      <TouchableOpacity 
        style={[isLargeScreen ? styles.navItemSidebar : styles.navItemBottom, isLargeScreen && { marginBottom: 20 }]}
        onPress={async () => {
          await supabase.auth.signOut();
          router.replace('/');
        }}
      >
        <Text style={styles.navIcon}>🚪</Text>
        {isLargeScreen ? (
          <Text style={styles.navTextSidebar}>Keluar</Text>
        ) : (
          <Text style={styles.navTextBottom}>Keluar</Text>
        )}
      </TouchableOpacity>
    </>
  );

  return (
    <View style={styles.container}>
      {isLargeScreen && (
        <View style={styles.sidebar}>
          <View style={styles.sidebarHeader}>
            <Text style={styles.logo}>LokA Admin</Text>
            <Text style={styles.roleText}>Administrator Panel</Text>
          </View>
          <View style={styles.sidebarNav}>
            <NavLinks />
          </View>
        </View>
      )}

      <View style={styles.mainContent}>
        <Slot />
      </View>

      {!isLargeScreen && (
        <View style={styles.bottomNav}>
          <NavLinks />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#F0F2F5',
  },
  mainContent: {
    flex: 1,
  },
  sidebar: {
    width: 250,
    backgroundColor: '#1E293B',
    display: 'flex',
    flexDirection: 'column',
  },
  sidebarHeader: {
    padding: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
  },
  roleText: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 4,
  },
  sidebarNav: {
    flex: 1,
    padding: 20,
    display: 'flex',
    flexDirection: 'column',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
    backgroundColor: '#1E293B',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: Platform.OS === 'ios' ? 20 : 0,
    elevation: 10,
  },
  navItemSidebar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  navItemActiveSidebar: {
    backgroundColor: '#334155',
  },
  navItemBottom: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  navItemActiveBottom: {
    // Optional
  },
  navIcon: {
    fontSize: 20,
  },
  navIconActive: {
    opacity: 1,
  },
  navTextSidebar: {
    fontSize: 15,
    color: '#94A3B8',
    marginLeft: 16,
    fontWeight: '500',
  },
  navTextActiveSidebar: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  navTextBottom: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 4,
  },
  navTextActiveBottom: {
    color: '#FFF',
    fontWeight: 'bold',
  },
});
