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
import { useAuth } from '../../src/context/AuthContext';
import { useTheme } from '../../src/context/ThemeContext';
import { useConversations } from '../../src/hooks/useConversations';
import Avatar from '../../src/components/common/Avatar';
import { formatMessageTime } from '../../src/utils/dateUtils';
import { getMessagePreview } from '../../src/utils/messageUtils';

export default function SearchScreen() {
  const { theme } = useTheme();
  const { user } = useAuth();
  const { conversations } = useConversations(user?.uid);
  const [query, setQuery] = useState('');

  const results = query.trim().length > 1
    ? conversations.filter(
        (c) =>
          c.otherName?.toLowerCase().includes(query.toLowerCase()) ||
          c.lastMessage?.text?.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const openChat = (conv) => {
    router.push({
      pathname: '/chat/[conversationId]',
      params: {
        conversationId: conv.id,
        otherName: conv.otherName || conv.otherUser?.displayName,
        otherUid: conv.otherUid || conv.otherUser?.uid,
        otherPhoto: conv.otherPhoto || '',
      },
    });
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.mode === 'dark' ? 'light-content' : 'dark-content'} />

      <Animated.View entering={FadeInDown.duration(400)} style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <View style={[styles.searchBar, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Ionicons name="search" size={16} color={theme.textMuted} />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Search messages…"
            placeholderTextColor={theme.inputPlaceholder}
            value={query}
            onChangeText={setQuery}
            autoFocus
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={16} color={theme.textMuted} />
            </TouchableOpacity>
          )}
        </View>
      </Animated.View>

      {query.trim().length <= 1 ? (
        <View style={styles.hint}>
          <Ionicons name="search-outline" size={48} color={theme.textMuted} />
          <Text style={[styles.hintText, { color: theme.textSecondary }]}>
            Type to search conversations
          </Text>
        </View>
      ) : results.length === 0 ? (
        <View style={styles.hint}>
          <Ionicons name="close-circle-outline" size={48} color={theme.textMuted} />
          <Text style={[styles.hintText, { color: theme.textSecondary }]}>No results for "{query}"</Text>
        </View>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <Animated.View entering={FadeInDown.delay(index * 40).springify()}>
              <TouchableOpacity
                onPress={() => openChat(item)}
                style={[styles.result, { backgroundColor: theme.surface }]}
                activeOpacity={0.75}
              >
                <Avatar
                  user={{ uid: item.otherUid, displayName: item.otherName, photoURL: item.otherPhoto }}
                  size={46}
                />
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={[styles.resultName, { color: theme.text }]}>{item.otherName}</Text>
                  <Text style={[styles.resultPreview, { color: theme.textSecondary }]} numberOfLines={1}>
                    {getMessagePreview(item.lastMessage)}
                  </Text>
                </View>
                <Text style={[styles.resultTime, { color: theme.textMuted }]}>
                  {formatMessageTime(item.lastMessage?.timestamp)}
                </Text>
              </TouchableOpacity>
            </Animated.View>
          )}
          contentContainerStyle={{ paddingBottom: 40 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingTop: 56, paddingBottom: 12, paddingHorizontal: 12, gap: 10 },
  backBtn: { padding: 4 },
  searchBar: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 14, borderWidth: 1 },
  searchInput: { flex: 1, fontSize: 15, height: 22 },
  hint: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, paddingBottom: 60 },
  hintText: { fontSize: 15, textAlign: 'center' },
  result: { flexDirection: 'row', alignItems: 'center', padding: 14, marginHorizontal: 12, marginBottom: 4, borderRadius: 14 },
  resultName: { fontSize: 15, fontWeight: '700', marginBottom: 3 },
  resultPreview: { fontSize: 13 },
  resultTime: { fontSize: 11, fontWeight: '500' },
});
