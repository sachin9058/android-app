import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  ScrollView,
  StatusBar,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useAuth } from '../../src/context/AuthContext';
import { useTheme } from '../../src/context/ThemeContext';
import { useAI } from '../../src/context/AIContext';
import Avatar from '../../src/components/common/Avatar';

export default function ProfileScreen() {
  const { theme, toggleTheme, resolvedMode } = useTheme();
  const { user, signOut } = useAuth();
  const { smartReplies, typingAssistant, autoReply, summarization, toggleSetting } = useAI();

  const handleSignOut = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: async () => {
          await signOut();
          router.replace('/(auth)/login');
        }
      },
    ]);
  };

  const Row = ({ icon, label, value, onToggle, onPress, color = theme.text, rightIcon = 'chevron-forward' }) => (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.row, { borderBottomColor: theme.borderSubtle }]}
      disabled={!onPress && !onToggle}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <View style={[styles.rowIcon, { backgroundColor: `${color}20` }]}>
        <Ionicons name={icon} size={18} color={color} />
      </View>
      <Text style={[styles.rowLabel, { color: theme.text }]}>{label}</Text>
      {onToggle ? (
        <Switch
          value={value}
          onValueChange={onToggle}
          trackColor={{ false: theme.border, true: `${theme.primary}80` }}
          thumbColor={value ? theme.primary : theme.textMuted}
        />
      ) : (
        <Ionicons name={rightIcon} size={16} color={theme.textMuted} />
      )}
    </TouchableOpacity>
  );

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={resolvedMode === 'dark' ? 'light-content' : 'dark-content'} />

      {/* Header */}
      <Animated.View entering={FadeInDown.duration(400)} style={styles.header}>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Profile</Text>
      </Animated.View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* User card */}
        <Animated.View
          entering={FadeInDown.delay(100).springify()}
          style={[styles.profileCard, { backgroundColor: theme.surface, shadowColor: theme.primary }]}
        >
          <Avatar user={user} size={80} />
          <View style={{ marginTop: 14, alignItems: 'center' }}>
            <Text style={[styles.userName, { color: theme.text }]}>{user?.displayName}</Text>
            <Text style={[styles.userEmail, { color: theme.textSecondary }]}>{user?.email}</Text>
          </View>
          <View style={[styles.onlineBadge, { backgroundColor: `${theme.success}20` }]}>
            <View style={[styles.onlineDot, { backgroundColor: theme.success }]} />
            <Text style={[styles.onlineLabel, { color: theme.success }]}>Online</Text>
          </View>
        </Animated.View>

        {/* Appearance */}
        <Animated.View entering={FadeInDown.delay(150)} style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textMuted }]}>Appearance</Text>
          <View style={[styles.sectionCard, { backgroundColor: theme.surface }]}>
            <Row
              icon={resolvedMode === 'dark' ? 'moon' : 'sunny'}
              label={`${resolvedMode === 'dark' ? 'Dark' : 'Light'} Mode`}
              value={resolvedMode === 'dark'}
              onToggle={toggleTheme}
              color={theme.warning}
            />
          </View>
        </Animated.View>

        {/* AI Features */}
        <Animated.View entering={FadeInDown.delay(200)} style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textMuted }]}>AI Features</Text>
          <View style={[styles.sectionCard, { backgroundColor: theme.surface }]}>
            <Row icon="bulb-outline" label="Smart Replies" value={smartReplies} onToggle={() => toggleSetting('smartReplies')} color={theme.primary} />
            <Row icon="text-outline" label="Typing Assistant" value={typingAssistant} onToggle={() => toggleSetting('typingAssistant')} color={theme.accent} />
            <Row icon="sparkles-outline" label="Auto-Reply" value={autoReply} onToggle={() => toggleSetting('autoReply')} color={theme.accentAlt} />
            <Row icon="document-text-outline" label="Chat Summarization" value={summarization} onToggle={() => toggleSetting('summarization')} color={theme.success} />
          </View>
        </Animated.View>

        {/* Account */}
        <Animated.View entering={FadeInDown.delay(250)} style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textMuted }]}>Account</Text>
          <View style={[styles.sectionCard, { backgroundColor: theme.surface }]}>
            <Row icon="person-outline" label="Edit Profile" onPress={() => Alert.alert('Coming soon')} color={theme.primary} />
            <Row icon="notifications-outline" label="Notifications" onPress={() => Alert.alert('Coming soon')} color={theme.warning} />
            <Row icon="shield-outline" label="Privacy & Security" onPress={() => Alert.alert('Coming soon')} color={theme.success} />
            <Row icon="help-circle-outline" label="Help & Support" onPress={() => Alert.alert('AuraChat Help', 'For support, email help@aura.chat')} color={theme.textSecondary} />
          </View>
        </Animated.View>

        {/* Sign out */}
        <Animated.View entering={FadeInDown.delay(300)} style={[styles.section, { paddingBottom: 20 }]}>
          <TouchableOpacity
            onPress={handleSignOut}
            style={[styles.signOutBtn, { backgroundColor: `${theme.error}18`, borderColor: `${theme.error}40` }]}
          >
            <Ionicons name="log-out-outline" size={20} color={theme.error} />
            <Text style={[styles.signOutText, { color: theme.error }]}>Sign Out</Text>
          </TouchableOpacity>
        </Animated.View>

        <Text style={[styles.version, { color: theme.textMuted }]}>AuraChat v1.0.0 · Powered by Gemini AI</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: { paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16 },
  headerTitle: { fontSize: 26, fontWeight: '800', letterSpacing: -0.5 },
  profileCard: { marginHorizontal: 16, marginBottom: 16, borderRadius: 20, padding: 24, alignItems: 'center', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.12, shadowRadius: 20, elevation: 6 },
  userName: { fontSize: 20, fontWeight: '800', marginBottom: 3 },
  userEmail: { fontSize: 13 },
  onlineBadge: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 12, paddingVertical: 5, borderRadius: 12, marginTop: 12 },
  onlineDot: { width: 7, height: 7, borderRadius: 4 },
  onlineLabel: { fontSize: 12, fontWeight: '700' },
  section: { marginHorizontal: 16, marginBottom: 16 },
  sectionTitle: { fontSize: 11, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8, marginLeft: 4 },
  sectionCard: { borderRadius: 16, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, gap: 12 },
  rowIcon: { width: 32, height: 32, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  rowLabel: { flex: 1, fontSize: 15, fontWeight: '500' },
  signOutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, padding: 16, borderRadius: 16, borderWidth: 1 },
  signOutText: { fontSize: 16, fontWeight: '700' },
  version: { textAlign: 'center', fontSize: 11, marginBottom: 24 },
});
