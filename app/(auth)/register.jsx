import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
} from 'react-native';
import { router, Link } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useAuth } from '../../src/context/AuthContext';
import { useTheme } from '../../src/context/ThemeContext';
import AuthInput from '../../src/components/auth/AuthInput';
import GradientButton from '../../src/components/common/GradientButton';

export default function RegisterScreen() {
  const { theme } = useTheme();
  const { signUp, loading, error, clearError } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [formError, setFormError] = useState('');

  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const confirmRef = useRef(null);

  const handleRegister = async () => {
    clearError();
    setFormError('');
    if (!name.trim()) return setFormError('Display name is required.');
    if (!email.trim()) return setFormError('Email is required.');
    if (password.length < 6) return setFormError('Password must be at least 6 characters.');
    if (password !== confirm) return setFormError('Passwords do not match.');

    const result = await signUp(email.trim(), password, name.trim());
    if (result.success) {
      router.replace('/(app)');
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <StatusBar barStyle="light-content" />

      <View style={styles.blobContainer} pointerEvents="none">
        <View style={[styles.blob, { backgroundColor: `${theme.accent}25` }]} />
        <View style={[styles.blob2, { backgroundColor: `${theme.primary}20` }]} />
      </View>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.logoArea}>
            <LinearGradient
              colors={[theme.accent, theme.primary]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.logoGrad}
            >
              <Ionicons name="person-add" size={32} color="#FFFFFF" />
            </LinearGradient>
            <Text style={[styles.logoTitle, { color: theme.text }]}>Create Account</Text>
            <Text style={[styles.logoSub, { color: theme.textSecondary }]}>
              Join AuraChat today
            </Text>
          </Animated.View>

          <Animated.View
            entering={FadeInUp.delay(200).springify()}
            style={[styles.card, { backgroundColor: theme.surface, shadowColor: theme.primary }]}
          >
            <AuthInput
              label="Display Name"
              value={name}
              onChangeText={setName}
              placeholder="Your name"
              autoCapitalize="words"
              icon="person-outline"
              onSubmitEditing={() => emailRef.current?.focus()}
              returnKeyType="next"
            />
            <AuthInput
              inputRef={emailRef}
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
              placeholder="Min. 6 characters"
              secureTextEntry
              icon="lock-closed-outline"
              onSubmitEditing={() => confirmRef.current?.focus()}
              returnKeyType="next"
            />
            <AuthInput
              inputRef={confirmRef}
              label="Confirm Password"
              value={confirm}
              onChangeText={setConfirm}
              placeholder="Repeat password"
              secureTextEntry
              icon="shield-checkmark-outline"
              onSubmitEditing={handleRegister}
              returnKeyType="go"
            />

            {(formError || error) && (
              <View style={[styles.errorBox, { backgroundColor: `${theme.error}18`, borderColor: `${theme.error}40` }]}>
                <Ionicons name="alert-circle" size={15} color={theme.error} />
                <Text style={[styles.errorText, { color: theme.error }]}>{formError || error}</Text>
              </View>
            )}

            <GradientButton
              label="Create Account"
              onPress={handleRegister}
              loading={loading}
              style={{ marginTop: 20, width: '100%' }}
            />
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(400)} style={styles.footer}>
            <Text style={[styles.footerText, { color: theme.textSecondary }]}>
              Already have an account?{' '}
            </Text>
            <Link href="/(auth)/login" asChild>
              <TouchableOpacity>
                <Text style={[styles.footerLink, { color: theme.primary }]}>Sign in</Text>
              </TouchableOpacity>
            </Link>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1, justifyContent: 'center', padding: 24, paddingTop: 60, paddingBottom: 40 },
  blobContainer: { ...StyleSheet.absoluteFillObject, overflow: 'hidden' },
  blob: { position: 'absolute', width: 280, height: 280, borderRadius: 140, top: -80, left: -60 },
  blob2: { position: 'absolute', width: 220, height: 220, borderRadius: 110, bottom: 60, right: -50 },
  logoArea: { alignItems: 'center', marginBottom: 30 },
  logoGrad: { width: 72, height: 72, borderRadius: 22, alignItems: 'center', justifyContent: 'center', marginBottom: 14, shadowColor: '#00D4FF', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.4, shadowRadius: 14, elevation: 8 },
  logoTitle: { fontSize: 26, fontWeight: '800', letterSpacing: -0.5 },
  logoSub: { fontSize: 14, marginTop: 4 },
  card: { borderRadius: 24, padding: 24, shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.15, shadowRadius: 30, elevation: 10 },
  errorBox: { flexDirection: 'row', alignItems: 'center', gap: 7, padding: 10, borderRadius: 10, borderWidth: 1, marginTop: 4 },
  errorText: { fontSize: 13, flex: 1, fontWeight: '500' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  footerText: { fontSize: 14 },
  footerLink: { fontSize: 14, fontWeight: '700' },
});
