import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  StatusBar,
  RefreshControl,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import { useAuth } from '../../src/context/AuthContext';
import { useTheme } from '../../src/context/ThemeContext';
import { useConversations } from '../../src/hooks/useConversations';
import Avatar from '../../src/components/common/Avatar';
import Badge from '../../src/components/common/Badge';
import { getMessagePreview } from '../../src/utils/messageUtils';
import { formatMessageTime } from '../../src/utils/dateUtils';

export default function HomeScreen() {
  const { theme } = useTheme();
  const { user } = useAuth();
  const { conversations, loading } = useConversations(user?.uid);
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const filtered = search.trim()
    ? conversations.filter(
        (c) =>
          c.otherName?.toLowerCase().includes(search.toLowerCase()) ||
          c.lastMessage?.text?.toLowerCase().includes(search.toLowerCase())
      )
    : conversations;

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  };

  const openChat = (conv) => {
    router.push({
      pathname: '/chat/[conversationId]',
      params: {
        conversationId: conv.id,
        otherName: conv.otherName || conv.otherUser?.displayName,
        otherUid: conv.otherUid || conv.otherUser?.uid,
        otherPhoto: conv.otherPhoto || conv.otherUser?.photoURL || '',
      },
    });
  };

  const renderItem = ({ item, index }) => (
    <Animated.View entering={FadeInRight.delay(index * 50).springify()}>
      <TouchableOpacity
        onPress={() => openChat(item)}
        activeOpacity={0.75}
        style={[styles.convRow, { backgroundColor: theme.surface }]}
      >
        <View style={styles.avatarWrap}>
          <Avatar
            user={{
              uid: item.otherUid || item.otherUser?.uid,
              displayName: item.otherName || item.otherUser?.displayName,
              photoURL: item.otherPhoto || item.otherUser?.photoURL,
              isOnline: item.otherUser?.isOnline,
            }}
            size={52}
            showOnline
          />
        </View>

        <View style={styles.content}>
          <View style={styles.topRow}>
            <Text style={[styles.name, { color: theme.text }]} numberOfLines={1}>
              {item.otherName || item.otherUser?.displayName || 'Unknown'}
            </Text>
            <Text style={[styles.time, { color: item.unreadCount > 0 ? theme.primary : theme.textMuted }]}>
              {item.timeLabel || formatMessageTime(item.lastMessage?.timestamp)}
            </Text>
          </View>
          <View style={styles.bottomRow}>
            <Text
              style={[
                styles.preview,
                {
                  color: item.unreadCount > 0 ? theme.text : theme.textSecondary,
                  fontWeight: item.unreadCount > 0 ? '600' : '400',
                },
              ]}
              numberOfLines={1}
            >
              {item.lastMessage?.senderId === user?.uid ? '✓ ' : ''}
              {getMessagePreview(item.lastMessage) || 'Start a conversation'}
            </Text>
            <Badge count={item.unreadCount} size={20} />
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.mode === 'dark' ? 'light-content' : 'dark-content'} />

      {/* Header */}
      <Animated.View entering={FadeInDown.duration(400)} style={styles.header}>
        <View>
          <Text style={[styles.headerTitle, { color: theme.text }]}>AuraChat</Text>
          <Text style={[styles.headerSub, { color: theme.textSecondary }]}>
            {conversations.length} conversations
          </Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={[styles.headerBtn, { backgroundColor: theme.surface }]}
            onPress={() => router.push('/(app)/search')}
          >
            <Ionicons name="search" size={20} color={theme.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.headerBtn, { backgroundColor: theme.surface }]}
            onPress={() => router.push('/(app)/profile')}
          >
            <Avatar user={user} size={36} />
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* Search bar */}
      <Animated.View entering={FadeInDown.delay(100)} style={styles.searchWrap}>
        <View style={[styles.searchBar, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Ionicons name="search" size={16} color={theme.textMuted} />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Search conversations…"
            placeholderTextColor={theme.inputPlaceholder}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={16} color={theme.textMuted} />
            </TouchableOpacity>
          )}
        </View>
      </Animated.View>

      {/* AI Banner */}
      <Animated.View entering={FadeInDown.delay(150)}>
        <TouchableOpacity
          style={[styles.aiBanner, { backgroundColor: `${theme.primary}18`, borderColor: `${theme.primary}40` }]}
          onPress={() => {
            const aiConv = conversations.find((c) => c.otherUser?.isAI || c.otherUid === 'ai-assistant');
            if (aiConv) openChat(aiConv);
          }}
        >
          <View style={[styles.aiIconWrap, { backgroundColor: theme.primary }]}>
            <Ionicons name="sparkles" size={16} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.aiBannerTitle, { color: theme.primary }]}>Chat with Aura AI</Text>
            <Text style={[styles.aiBannerSub, { color: theme.textSecondary }]}>
              Your intelligent assistant powered by Gemini
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color={theme.primary} />
        </TouchableOpacity>
      </Animated.View>

      {/* Conversations list */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor={theme.primary} />
        }
        ListEmptyComponent={
          !loading ? (
            <View style={styles.empty}>
              <Ionicons name="chatbubbles-outline" size={56} color={theme.textMuted} />
              <Text style={[styles.emptyTitle, { color: theme.text }]}>No conversations yet</Text>
              <Text style={[styles.emptySub, { color: theme.textSecondary }]}>
                Start chatting with someone!
              </Text>
            </View>
          ) : null
        }
      />

      {/* FAB */}
      <TouchableOpacity
        style={[styles.fab, { backgroundColor: theme.primary, shadowColor: theme.primary }]}
        onPress={() => router.push('/new-chat')}
      >
        <Ionicons name="create-outline" size={24} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 56, paddingBottom: 12 },
  headerTitle: { fontSize: 26, fontWeight: '800', letterSpacing: -0.5 },
  headerSub: { fontSize: 12, marginTop: 2, fontWeight: '500' },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerBtn: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  searchWrap: { paddingHorizontal: 16, marginBottom: 10 },
  searchBar: { flexDirection: 'row', alignItems: 'center', gap: 9, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 14, borderWidth: 1 },
  searchInput: { flex: 1, fontSize: 14, height: 22 },
  aiBanner: { marginHorizontal: 16, marginBottom: 12, borderRadius: 14, borderWidth: 1, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12 },
  aiIconWrap: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  aiBannerTitle: { fontSize: 13, fontWeight: '700' },
  aiBannerSub: { fontSize: 11, marginTop: 2 },
  list: { paddingBottom: 100 },
  convRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, marginHorizontal: 12, marginBottom: 4, borderRadius: 16, gap: 12 },
  avatarWrap: {},
  content: { flex: 1 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 },
  name: { fontSize: 15, fontWeight: '700', flex: 1 },
  time: { fontSize: 11, fontWeight: '500' },
  bottomRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  preview: { fontSize: 13, flex: 1, marginRight: 8 },
  empty: { alignItems: 'center', padding: 60, gap: 12 },
  emptyTitle: { fontSize: 18, fontWeight: '700' },
  emptySub: { fontSize: 14, textAlign: 'center' },
  fab: { position: 'absolute', bottom: 28, right: 24, width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.4, shadowRadius: 12, elevation: 8 },
});
