import { useEffect, useState } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { supabase } from '../lib/supabase';
import { View, ActivityIndicator, StyleSheet } from 'react-native';

export default function RootLayout() {
  const [isLoading, setIsLoading] = useState(true);
  const [session, setSession] = useState<any>(null);
  const [userRole, setUserRole] = useState<string | null>(null);
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setSession(session);

      if (session?.user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role, is_active')
          .eq('id', session.user.id)
          .single();
        setUserRole(profile?.role || 'user');
      } else {
        setUserRole(null);
      }

      setIsLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === 'login' || segments[0] === 'register' || segments[0] === 'checkout';
    const inDashboard = segments[0] === 'dashboard';
    const inAdmin = segments[0] === 'admin';
    const isLanding = segments.length === 0 || segments[0] === undefined;

    if (!session) {
      // Not logged in — only allow landing, login, register
      if (inDashboard || inAdmin) {
        router.replace('/login');
      }
    } else {
      // Logged in — redirect away from landing/login/register
      if (isLanding || segments[0] === 'login' || segments[0] === 'register') {
        if (userRole === 'admin') {
          router.replace('/admin');
        } else {
          router.replace('/dashboard');
        }
      }
      // Prevent non-admin from accessing admin routes
      if (inAdmin && userRole !== 'admin') {
        router.replace('/dashboard');
      }
    }
  }, [session, segments, isLoading, userRole]);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#208AEF" />
      </View>
    );
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
  },
});
