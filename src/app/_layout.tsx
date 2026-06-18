import { useEffect, useState } from 'react';
<<<<<<< HEAD
import { Stack, useRouter, useSegments } from 'expo-router';
=======
import { Stack, useRouter, useSegments, useRootNavigationState } from 'expo-router';
>>>>>>> ef5f88b (first commit)
import { supabase } from '../lib/supabase';
import { View, ActivityIndicator, StyleSheet } from 'react-native';

export default function RootLayout() {
  const [isLoading, setIsLoading] = useState(true);
  const [session, setSession] = useState<any>(null);
  const [userRole, setUserRole] = useState<string | null>(null);
<<<<<<< HEAD
  const segments = useSegments();
  const router = useRouter();
=======
  const [userActive, setUserActive] = useState<boolean>(false);
  const segments = useSegments();
  const router = useRouter();
  const navigationState = useRootNavigationState();
>>>>>>> ef5f88b (first commit)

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
<<<<<<< HEAD
      } else {
        setUserRole(null);
=======
        setUserActive(profile?.is_active ?? false);
      } else {
        setUserRole(null);
        setUserActive(false);
>>>>>>> ef5f88b (first commit)
      }

      setIsLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
<<<<<<< HEAD
    if (isLoading) return;
=======
    if (isLoading || !navigationState?.key) return;
>>>>>>> ef5f88b (first commit)

    const inAuthGroup = segments[0] === 'login' || segments[0] === 'register' || segments[0] === 'checkout';
    const inDashboard = segments[0] === 'dashboard';
    const inAdmin = segments[0] === 'admin';
    const isLanding = segments.length === 0 || segments[0] === undefined;

    if (!session) {
      // Not logged in — only allow landing, login, register
<<<<<<< HEAD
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
=======
      if (inDashboard || inAdmin || segments[0] === 'checkout') {
        router.replace('/login');
      }
    } else {
      // Logged in
      if (userRole === 'admin') {
        if (!inAdmin) {
          router.replace('/admin');
        }
      } else if (!userActive) {
        // Inactive user — only allow checkout
        if (segments[0] !== 'checkout') {
          router.replace('/checkout');
        }
      } else {
        // Active user — redirect away from landing/login/register/checkout
        if (isLanding || segments[0] === 'login' || segments[0] === 'register' || segments[0] === 'checkout') {
          router.replace('/dashboard');
        }
        // Prevent non-admin from accessing admin routes
        if (inAdmin) {
          router.replace('/dashboard');
        }
      }
    }
  }, [session, segments, isLoading, userRole, userActive, navigationState]);
>>>>>>> ef5f88b (first commit)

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
