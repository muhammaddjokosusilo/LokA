import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, useWindowDimensions, Platform } from 'react-native';
import { router } from 'expo-router';
import { supabase } from '../lib/supabase';

export default function App() {
  const { width } = useWindowDimensions();
  const isLargeScreen = width >= 768;
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

<<<<<<< HEAD
=======
  if (Platform.OS !== 'web') {
    return (
      <View style={styles.mobileContainer}>
        <View style={styles.mobileCard}>
          <Text style={styles.mobileLogo}>LokA</Text>
          <Text style={styles.mobileSubtitle}>Platform Pelatihan Profesional & Sertifikasi Global</Text>
          
          <View style={styles.mobileBtnContainer}>
            {session ? (
              <TouchableOpacity style={styles.mobilePrimaryBtn} onPress={() => router.push('/dashboard')}>
                <Text style={styles.mobilePrimaryBtnText}>Ke Dashboard</Text>
              </TouchableOpacity>
            ) : (
              <>
                <TouchableOpacity style={styles.mobilePrimaryBtn} onPress={() => router.push('/login')}>
                  <Text style={styles.mobilePrimaryBtnText}>Masuk ke Akun</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.mobileSecondaryBtn} onPress={() => router.push('/register')}>
                  <Text style={styles.mobileSecondaryBtnText}>Daftar / Buat Akun</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </View>
    );
  }

>>>>>>> ef5f88b (first commit)
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Header */}
      <View style={[styles.header, isLargeScreen ? styles.headerLarge : styles.headerSmall]}>
        <Text style={styles.logo}>LokA</Text>
        
        {isLargeScreen && (
          <View style={styles.navLinks}>
            <TouchableOpacity><Text style={[styles.navText, styles.navTextActive]}>Home</Text></TouchableOpacity>
            <TouchableOpacity><Text style={styles.navText}>Programs</Text></TouchableOpacity>
            <TouchableOpacity><Text style={styles.navText}>About</Text></TouchableOpacity>
            <TouchableOpacity><Text style={styles.navText}>Contact</Text></TouchableOpacity>
          </View>
        )}

        <View style={styles.authContainer}>
          {session ? (
            <TouchableOpacity style={styles.registerBtn} onPress={() => router.push('/dashboard')}>
              <Text style={styles.registerText}>Ke Dashboard</Text>
            </TouchableOpacity>
          ) : (
            <>
              <TouchableOpacity style={styles.loginBtn} onPress={() => router.push('/login')}>
                <Text style={styles.loginText}>Login</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.registerBtn} onPress={() => router.push('/register')}>
                <Text style={styles.registerText}>Register</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>

      {/* Hero Section */}
      <View style={[styles.hero, isLargeScreen ? styles.heroLarge : styles.heroSmall]}>
        <View style={styles.heroContent}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Mulai Perjalanan Anda</Text>
          </View>
          
          <Text style={[styles.heroTitle, isLargeScreen ? styles.heroTitleLarge : styles.heroTitleSmall]}>
            Wujudkan Karir {'\n'}
            <Text style={styles.heroTitleHighlight}>Internasional</Text> Anda
          </Text>
          
          <Text style={styles.heroDescription}>
            Program pelatihan profesional dan sertifikasi global untuk mempersiapkan Anda menghadapi dunia kerja internasional. Bergabunglah dengan ribuan alumni sukses kami.
          </Text>
          
          <TouchableOpacity style={styles.ctaBtn} onPress={() => session ? router.push('/dashboard') : router.push('/register')}>
            <Text style={styles.ctaText}>Mulai Sekarang</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.heroImageContainer, isLargeScreen ? { marginLeft: 40 } : { marginTop: 40 }]}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop' }} 
            style={styles.heroImage} 
            resizeMode="cover"
          />
        </View>
      </View>

      {/* Footer */}
      <View style={[styles.footer, isLargeScreen ? styles.footerLarge : styles.footerSmall]}>
        <View style={styles.footerLeft}>
          <Text style={styles.footerLogo}>LokA</Text>
          <Text style={styles.footerText}>© 2024 LPK LokA Indonesia.</Text>
          <Text style={styles.footerText}>Empowering Future</Text>
          <Text style={styles.footerText}>Professionals.</Text>
        </View>

        <View style={styles.footerRight}>
          <Text style={styles.footerTitle}>Tautan Cepat</Text>
          <TouchableOpacity><Text style={styles.footerLink}>Contact Us</Text></TouchableOpacity>
          <TouchableOpacity><Text style={styles.footerLink}>Privacy Policy</Text></TouchableOpacity>
          <TouchableOpacity><Text style={styles.footerLink}>Terms of Service</Text></TouchableOpacity>
          <TouchableOpacity><Text style={styles.footerLink}>Quick Links</Text></TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0', // Very light peach/pink background
  },
  contentContainer: {
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 20,
    backgroundColor: '#FFF8F0',
  },
  headerLarge: {
    paddingHorizontal: 80,
  },
  headerSmall: {
    paddingHorizontal: 20,
  },
  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#8B4513',
  },
  navLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 30,
  },
  navText: {
    fontSize: 15,
    color: '#555',
    fontWeight: '600',
  },
  navTextActive: {
    color: '#8B4513',
    fontWeight: 'bold',
    borderBottomWidth: 2,
    borderBottomColor: '#8B4513',
    paddingBottom: 4,
  },
  authContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  loginBtn: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#8B4513',
  },
  loginText: {
    color: '#8B4513',
    fontWeight: 'bold',
    fontSize: 14,
  },
  registerBtn: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: '#8B4513',
  },
  registerText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  hero: {
    flex: 1,
    backgroundColor: '#FFF8F0',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroLarge: {
    flexDirection: 'row',
    paddingHorizontal: 80,
    paddingVertical: 60,
  },
  heroSmall: {
    flexDirection: 'column',
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  heroContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  badge: {
    backgroundColor: '#FCE8DB',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginBottom: 24,
  },
  badgeText: {
    color: '#8B4513',
    fontSize: 12,
    fontWeight: 'bold',
  },
  heroTitle: {
    fontWeight: 'bold',
    color: '#2A1711',
    lineHeight: 56,
  },
  heroTitleLarge: {
    fontSize: 48,
  },
  heroTitleSmall: {
    fontSize: 36,
    lineHeight: 44,
  },
  heroTitleHighlight: {
    color: '#A0522D',
  },
  heroDescription: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
    marginTop: 20,
    marginBottom: 30,
    maxWidth: 500,
  },
  ctaBtn: {
    backgroundColor: '#8B4513',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 8,
  },
  ctaText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  heroImageContainer: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroImage: {
    width: '100%',
    height: 400,
    borderRadius: 12,
  },
  footer: {
    backgroundColor: '#FDE4D0',
  },
  footerLarge: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 80,
    paddingVertical: 60,
  },
  footerSmall: {
    flexDirection: 'column',
    paddingHorizontal: 20,
    paddingVertical: 40,
    gap: 40,
  },
  footerLeft: {
    flex: 1,
  },
  footerLogo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2A1711',
    marginBottom: 16,
  },
  footerText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 4,
  },
  footerRight: {
    flex: 1,
    alignItems: Platform.OS === 'web' ? 'flex-start' : 'flex-start',
  },
  footerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2A1711',
    marginBottom: 16,
  },
  footerLink: {
    fontSize: 14,
    color: '#555',
    marginBottom: 10,
<<<<<<< HEAD
=======
  },
  mobileContainer: {
    flex: 1,
    backgroundColor: '#FFF8F0',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  mobileCard: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#8B4513',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  mobileLogo: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#8B4513',
    marginBottom: 12,
  },
  mobileSubtitle: {
    fontSize: 15,
    color: '#555',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 36,
  },
  mobileBtnContainer: {
    width: '100%',
    gap: 16,
  },
  mobilePrimaryBtn: {
    backgroundColor: '#8B4513',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    width: '100%',
  },
  mobilePrimaryBtnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  mobileSecondaryBtn: {
    borderWidth: 2,
    borderColor: '#8B4513',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    width: '100%',
  },
  mobileSecondaryBtnText: {
    color: '#8B4513',
    fontSize: 16,
    fontWeight: 'bold',
>>>>>>> ef5f88b (first commit)
  }
});
