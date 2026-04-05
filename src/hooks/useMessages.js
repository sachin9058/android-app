import { useState, useEffect, useCallback } from 'react';
import { subscribeToMessages, sendMessage as _sendMessage, markConversationRead } from '../services/chatService';
import { sortByTimestamp } from '../utils/messageUtils';

export function useMessages(conversationId, myUid) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!conversationId) return;

    setLoading(true);
    const unsubscribe = subscribeToMessages(conversationId, (msgs) => {
      setMessages(sortByTimestamp(msgs));
      setLoading(false);
    });

    // Mark as read
    if (myUid) markConversationRead(conversationId, myUid).catch(() => {});

    return unsubscribe;
  }, [conversationId, myUid]);

  const sendMessage = useCallback(
    async (text, imageUrl = null, isAI = false) => {
      if (!text?.trim() && !imageUrl) return;
      return _sendMessage(conversationId, {
        senderId: myUid,
        receiverId: null,
        text: text?.trim() || '',
        imageUrl,
        isAI,
      });
    },
    [conversationId, myUid]
  );

  return { messages, loading, sendMessage };
}
