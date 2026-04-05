import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useAuth } from '../src/context/AuthContext';
import { useTheme } from '../src/context/ThemeContext';
import { DEMO_CONTACTS } from '../src/constants/demoData';
import { getOrCreateConversation } from '../src/services/chatService';
import Avatar from '../src/components/common/Avatar';
import LoadingScreen from '../src/components/common/LoadingScreen';
import { isDemoMode } from '../src/services/firebase';

export default function NewChatScreen() {
  const { theme } = useTheme();
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const contacts = isDemoMode ? DEMO_CONTACTS.filter((c) => c.uid !== user?.uid) : [];

  const filtered = search.trim()
    ? contacts.filter((c) => c.displayName?.toLowerCase().includes(search.toLowerCase()) || c.email?.toLowerCase().includes(search.toLowerCase()))
    : contacts;

  const startChat = async (contact) => {
    setLoading(true);
    try {
      const convId = await getOrCreateConversation(user.uid, contact.uid, user, contact);
      router.replace({
        pathname: '/chat/[conversationId]',
        params: {
          conversationId: convId,
          otherName: contact.displayName,
          otherUid: contact.uid,
          otherPhoto: contact.photoURL || '',
        },
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingScreen message="Starting chat…" />;

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.mode === 'dark' ? 'light-content' : 'dark-content'} />
      <Animated.View entering={FadeInDown.duration(400)} style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: theme.text }]}>New Chat</Text>
      </Animated.View>

      <View style={styles.searchWrap}>
        <View style={[styles.searchBar, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Ionicons name="search" size={16} color={theme.textMuted} />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Search contacts…"
            placeholderTextColor={theme.inputPlaceholder}
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.uid}
        renderItem={({ item, index }) => (
          <Animated.View entering={FadeInDown.delay(index * 40).springify()}>
            <TouchableOpacity
              onPress={() => startChat(item)}
              style={[styles.contactRow, { backgroundColor: theme.surface }]}
              activeOpacity={0.75}
            >
              <Avatar user={item} size={48} showOnline />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <View style={styles.nameRow}>
                  <Text style={[styles.name, { color: theme.text }]}>{item.displayName}</Text>
                  {item.isAI && (
                    <View style={[styles.aiTag, { backgroundColor: `${theme.primary}20` }]}>
                      <Ionicons name="sparkles" size={10} color={theme.primary} />
                      <Text style={[styles.aiTagText, { color: theme.primary }]}>AI</Text>
                    </View>
                  )}
                </View>
                <Text style={[styles.email, { color: theme.textSecondary }]}>{item.email}</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={theme.textMuted} />
            </TouchableOpacity>
          </Animated.View>
        )}
        contentContainerStyle={{ paddingBottom: 40 }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="people-outline" size={52} color={theme.textMuted} />
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>No contacts found</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingTop: 56, paddingHorizontal: 16, paddingBottom: 14, gap: 10 },
  backBtn: { padding: 4 },
  title: { fontSize: 22, fontWeight: '800' },
  searchWrap: { paddingHorizontal: 16, marginBottom: 10 },
  searchBar: { flexDirection: 'row', alignItems: 'center', gap: 9, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 14, borderWidth: 1 },
  searchInput: { flex: 1, fontSize: 14, height: 22 },
  contactRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, marginHorizontal: 12, marginBottom: 4, borderRadius: 16 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 3 },
  name: { fontSize: 15, fontWeight: '700' },
  email: { fontSize: 13 },
  aiTag: { flexDirection: 'row', alignItems: 'center', gap: 3, paddingHorizontal: 7, paddingVertical: 2, borderRadius: 8 },
  aiTagText: { fontSize: 9, fontWeight: '700' },
  empty: { alignItems: 'center', paddingTop: 60, gap: 12 },
  emptyText: { fontSize: 15 },
});
