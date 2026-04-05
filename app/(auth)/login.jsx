import React, { useRef, useState } from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  StatusBar,
} from 'react-native';
import { router, Link } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  FadeInDown,
  FadeInUp,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { useAuth } from '../../src/context/AuthContext';
import { useTheme } from '../../src/context/ThemeContext';
import AuthInput from '../../src/components/auth/AuthInput';
import GradientButton from '../../src/components/common/GradientButton';

export default function LoginScreen() {
  const { theme } = useTheme();
  const { signIn, loading, error, clearError } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState('');
  const passwordRef = useRef(null);

  const handleLogin = async () => {
    clearError();
    setFormError('');
    if (!email.trim()) return setFormError('Email is required.');
    if (!password) return setFormError('Password is required.');

    const result = await signIn(email.trim(), password);
    if (result.success) {
      router.replace('/(app)');
    }
  };

  const handleDemoLogin = async () => {
    clearError();
    const result = await signIn('demo@aura.chat', 'demo1234');
    if (result.success) {
      router.replace('/(app)');
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <StatusBar barStyle="light-content" />

      {/* Background gradient blobs */}
      <View style={styles.blobContainer} pointerEvents="none">
        <View style={[styles.blob, styles.blob1, { backgroundColor: `${theme.primary}30` }]} />
        <View style={[styles.blob, styles.blob2, { backgroundColor: `${theme.accent}20` }]} />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Logo */}
          <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.logoArea}>
            <LinearGradient
              colors={[theme.primary, theme.accent]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.logoGrad}
            >
              <Ionicons name="chatbubbles" size={36} color="#FFFFFF" />
            </LinearGradient>
            <Text style={[styles.logoTitle, { color: theme.text }]}>AuraChat</Text>
            <Text style={[styles.logoSub, { color: theme.textSecondary }]}>
              AI-powered messaging
            </Text>
          </Animated.View>

          {/* Card */}
          <Animated.View
            entering={FadeInUp.delay(200).springify()}
            style={[styles.card, { backgroundColor: theme.surface, shadowColor: theme.primary }]}
          >
            <Text style={[styles.heading, { color: theme.text }]}>Welcome back</Text>
            <Text style={[styles.sub, { color: theme.textSecondary }]}>Sign in to continue</Text>

            <View style={{ marginTop: 20 }}>
              <AuthInput
                label="Email"
                value={email}
                onChangeText={setEmail}
                placeholder="you@email.com"
                keyboardType="email-address"
                icon="mail-outline"
                onSubmitEditing={() => passwordRef.current?.focus()}
                returnKeyType="next"
              />
              <AuthInput
                inputRef={passwordRef}
                label="Password"
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                secureTextEntry
                icon="lock-closed-outline"
                onSubmitEditing={handleLogin}
                returnKeyType="go"
              />
            </View>

            {(formError || error) && (
              <Animated.View entering={FadeInDown.duration(200)}>
                <View style={[styles.errorBox, { backgroundColor: `${theme.error}18`, borderColor: `${theme.error}40` }]}>
                  <Ionicons name="alert-circle" size={15} color={theme.error} />
                  <Text style={[styles.errorText, { color: theme.error }]}>
                    {formError || error}
                  </Text>
                </View>
              </Animated.View>
            )}

            <GradientButton
              label="Sign In"
              onPress={handleLogin}
              loading={loading}
              style={{ marginTop: 20, width: '100%' }}
            />

            {/* Demo mode CTA */}
            <TouchableOpacity
              onPress={handleDemoLogin}
              style={[styles.demoBtn, { borderColor: theme.border }]}
            >
              <Ionicons name="sparkles" size={14} color={theme.primary} />
              <Text style={[styles.demoBtnText, { color: theme.primary }]}>
                Try Demo (no account needed)
              </Text>
            </TouchableOpacity>
          </Animated.View>

          {/* Sign up link */}
          <Animated.View entering={FadeInUp.delay(400)} style={styles.footer}>
            <Text style={[styles.footerText, { color: theme.textSecondary }]}>
              Don't have an account?{' '}
            </Text>
            <Link href="/(auth)/register" asChild>
              <TouchableOpacity>
                <Text style={[styles.footerLink, { color: theme.primary }]}>Sign up</Text>
              </TouchableOpacity>
            </Link>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  blobContainer: { ...StyleSheet.absoluteFillObject, overflow: 'hidden' },
  blob: { position: 'absolute', borderRadius: 999 },
  blob1: { width: 300, height: 300, top: -100, right: -80 },
  blob2: { width: 250, height: 250, bottom: 50, left: -80 },
  logoArea: { alignItems: 'center', marginBottom: 36 },
  logoGrad: {
    width: 80,
    height: 80,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 10,
  },
  logoTitle: { fontSize: 30, fontWeight: '800', letterSpacing: -0.5 },
  logoSub: { fontSize: 14, marginTop: 4, fontWeight: '500' },
  card: {
    borderRadius: 24,
    padding: 24,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 30,
    elevation: 10,
  },
  heading: { fontSize: 22, fontWeight: '800' },
  sub: { fontSize: 14, marginTop: 4 },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    marginTop: 12,
  },
  errorText: { fontSize: 13, flex: 1, fontWeight: '500' },
  demoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 14,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  demoBtnText: { fontSize: 14, fontWeight: '600' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 28 },
  footerText: { fontSize: 14 },
  footerLink: { fontSize: 14, fontWeight: '700' },
});
