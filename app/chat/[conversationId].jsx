import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Alert,
  Keyboard,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { useLocalSearchParams, router, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useAuth } from '../../src/context/AuthContext';
import { useTheme } from '../../src/context/ThemeContext';
import { useMessages } from '../../src/hooks/useMessages';
import { useSmartReplies } from '../../src/hooks/useSmartReplies';
import MessageBubble from '../../src/components/chat/MessageBubble';
import TypingIndicator from '../../src/components/chat/TypingIndicator';
import SmartReplySuggestions from '../../src/components/chat/SmartReplySuggestions';
import ChatInput from '../../src/components/chat/ChatInput';
import AISummarySheet from '../../src/components/chat/AISummarySheet';
import Avatar from '../../src/components/common/Avatar';
import { groupMessagesByDate, formatDateHeader } from '../../src/utils/dateUtils';
import { summarizeChat } from '../../src/services/aiService';
import { subscribeToTyping, updateTypingStatus } from '../../src/services/chatService';
import { useAI } from '../../src/context/AIContext';

export default function ChatScreen() {
  const { theme } = useTheme();
  const { user } = useAuth();
  const { autoReply } = useAI();
  const params = useLocalSearchParams();

  const { conversationId, otherName, otherUid, otherPhoto } = params;

  const { messages, loading, sendMessage } = useMessages(conversationId, user?.uid);
  const { suggestions, loading: suggestionsLoading, dismiss: dismissSuggestions } = useSmartReplies(messages);

  const flatListRef = useRef(null);
  const [isTyping, setIsTyping] = useState(false); // other user typing
  const [showSummary, setShowSummary] = useState(false);
  const [summary, setSummary] = useState('');
  const [summaryLoading, setSummaryLoading] = useState(false);

  const otherUserObj = {
    uid: otherUid,
    displayName: otherName,
    photoURL: otherPhoto || null,
    isOnline: true,
  };

  // Subscribe to other user's typing status
  useEffect(() => {
    if (!conversationId || !otherUid) return;
    const unsub = subscribeToTyping(conversationId, otherUid, (typing) => {
      setIsTyping(typing);
    });
    return unsub;
  }, [conversationId, otherUid]);

  // Scroll to bottom on new messages
  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
    }
  }, [messages.length]);

  const handleSend = useCallback(
    async (text) => {
      dismissSuggestions();
      await sendMessage(text);
    },
    [sendMessage, dismissSuggestions]
  );

  const handleSuggestionSelect = (s) => {
    handleSend(s);
  };

  const handleSummarize = async () => {
    setSummaryLoading(true);
    setShowSummary(true);
    try {
      const result = await summarizeChat(messages);
      setSummary(result);
    } finally {
      setSummaryLoading(false);
    }
  };

  const handleLongPressMessage = (msg) => {
    const actions = [
      { text: 'Copy', onPress: () => {} },
      { text: 'Summarize Chat', onPress: handleSummarize },
      { text: 'Cancel', style: 'cancel' },
    ];
    Alert.alert('Message Options', undefined, actions);
  };

  // Grouped messages with date headers
  const grouped = groupMessagesByDate(messages);

  const renderItem = ({ item }) => {
    if (item.type === 'date') {
      return (
        <View style={styles.dateHeader}>
          <Text style={[styles.dateText, { color: theme.textMuted, backgroundColor: theme.surfaceAlt }]}>
            {formatDateHeader(item.date)}
          </Text>
        </View>
      );
    }
    return (
      <MessageBubble
        message={item}
        isMe={item.senderId === user?.uid}
        onLongPress={() => handleLongPressMessage(item)}
      />
    );
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <StatusBar barStyle="light-content" />

      {/* Custom header */}
      <Animated.View
        entering={FadeIn.duration(300)}
        style={[styles.header, { backgroundColor: theme.surface, borderBottomColor: theme.border }]}
      >
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={theme.text} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.headerInfo} activeOpacity={0.8}>
          <Avatar user={otherUserObj} size={38} showOnline />
          <View style={{ marginLeft: 10 }}>
            <Text style={[styles.headerName, { color: theme.text }]} numberOfLines={1}>
              {otherName}
            </Text>
            <Text style={[styles.headerStatus, { color: isTyping ? theme.success : theme.textMuted }]}>
              {isTyping ? '✦ typing…' : 'online'}
            </Text>
          </View>
        </TouchableOpacity>

        <View style={styles.headerActions}>
          <TouchableOpacity
            onPress={handleSummarize}
            style={[styles.actionBtn, { backgroundColor: `${theme.primary}20` }]}
          >
            <Ionicons name="sparkles" size={18} color={theme.primary} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, { backgroundColor: theme.surfaceAlt }]}>
            <Ionicons name="ellipsis-vertical" size={18} color={theme.textSecondary} />
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* Messages */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
        <FlatList
          ref={flatListRef}
          data={grouped}
          keyExtractor={(item) => item.id || item.date?.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.messageList}
          showsVerticalScrollIndicator={false}
          onLayout={() => flatListRef.current?.scrollToEnd({ animated: false })}
          initialNumToRender={20}
          maxToRenderPerBatch={15}
          windowSize={10}
        />

        <TypingIndicator visible={isTyping} />

        {/* Smart replies */}
        <SmartReplySuggestions
          suggestions={suggestions}
          loading={suggestionsLoading}
          onSelect={handleSuggestionSelect}
          onDismiss={dismissSuggestions}
        />

        {/* Input */}
        <ChatInput
          onSend={handleSend}
          conversationMessages={messages}
          onAttach={() => Alert.alert('Coming soon', 'File sharing will be available soon!')}
          onVoice={() => Alert.alert('Voice Input', 'Hold to record a voice message')}
        />
      </KeyboardAvoidingView>

      {/* AI Summary Sheet */}
      <AISummarySheet
        visible={showSummary}
        summary={summary}
        loading={summaryLoading}
        onClose={() => setShowSummary(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 12,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    gap: 8,
  },
  backBtn: { padding: 4 },
  headerInfo: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  headerName: { fontSize: 16, fontWeight: '700' },
  headerStatus: { fontSize: 12, marginTop: 1, fontWeight: '500' },
  headerActions: { flexDirection: 'row', gap: 8 },
  actionBtn: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  messageList: { paddingTop: 12, paddingBottom: 8 },
  dateHeader: { alignItems: 'center', marginVertical: 10 },
  dateText: { fontSize: 11, fontWeight: '600', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 10, overflow: 'hidden' },
});
