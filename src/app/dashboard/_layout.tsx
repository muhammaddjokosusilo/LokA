import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useWindowDimensions, Platform } from 'react-native';
import { Slot, useRouter, usePathname } from 'expo-router';
<<<<<<< HEAD
=======
import { useSafeAreaInsets } from 'react-native-safe-area-context';
>>>>>>> ef5f88b (first commit)
import { supabase } from '../../lib/supabase';

export default function DashboardLayout() {
  const { width } = useWindowDimensions();
  const isLargeScreen = width >= 768;
  const router = useRouter();
  const pathname = usePathname();
<<<<<<< HEAD
=======
  const insets = useSafeAreaInsets();
>>>>>>> ef5f88b (first commit)

  const navItems = [
    { name: 'Beranda', path: '/dashboard', icon: '🏠' },
    { name: 'Materi', path: '/dashboard/materials', icon: '📚' },
    { name: 'Dokumen', path: '/dashboard/upload-documents', icon: '📄' },
    { name: 'Profil', path: '/dashboard/profile', icon: '👤' },
  ];

  const NavLinks = () => (
    <>
      {navItems.map(item => {
        // Simple active check
        const isActive = pathname === item.path || (pathname.startsWith(item.path) && item.path !== '/dashboard');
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
      {isLargeScreen && (
        <View style={{ flex: 1 }} />
      )}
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
            <Text style={styles.logo}>LokA</Text>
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
<<<<<<< HEAD
        <View style={styles.bottomNav}>
=======
        <View style={[
          styles.bottomNav, 
          { 
            height: 60 + Math.max(insets.bottom, 12), 
            paddingBottom: Math.max(insets.bottom, 8) 
          }
        ]}>
>>>>>>> ef5f88b (first commit)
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
    backgroundColor: '#F5F7FA',
  },
  mainContent: {
    flex: 1,
  },
  sidebar: {
    width: 250,
    backgroundColor: '#FFF',
    borderRightWidth: 1,
    borderRightColor: '#EFEFEF',
    display: 'flex',
    flexDirection: 'column',
  },
  sidebarHeader: {
    padding: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#EFEFEF',
  },
  logo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#8B4513',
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
<<<<<<< HEAD
    height: 70,
=======
>>>>>>> ef5f88b (first commit)
    backgroundColor: '#FFF',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#EFEFEF',
<<<<<<< HEAD
    paddingBottom: Platform.OS === 'ios' ? 20 : 0,
=======
>>>>>>> ef5f88b (first commit)
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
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
    backgroundColor: '#FFF8F0',
  },
  navItemBottom: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  navItemActiveBottom: {
    // optional indicator
  },
  navIcon: {
    fontSize: 20,
    marginRight: 0,
  },
  navIconActive: {
    opacity: 1,
  },
  navTextSidebar: {
    fontSize: 16,
    color: '#555',
    marginLeft: 16,
    fontWeight: '500',
  },
  navTextActiveSidebar: {
    color: '#8B4513',
    fontWeight: 'bold',
  },
  navTextBottom: {
    fontSize: 12,
    color: '#555',
    marginTop: 4,
  },
  navTextActiveBottom: {
    color: '#8B4513',
    fontWeight: 'bold',
  },
});
