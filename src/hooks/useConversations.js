import { useState, useEffect } from 'react';
import { subscribeToConversations } from '../services/chatService';
import { formatMessageTime } from '../utils/dateUtils';

export function useConversations(uid) {
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!uid) return;
    setLoading(true);

    const unsubscribe = subscribeToConversations(uid, (convs) => {
      const enriched = convs.map((c) => {
        const otherUid = c.participants?.find((p) => p !== uid);
        const details = c.participantDetails?.[otherUid] || {};
        return {
          ...c,
          otherUid,
          otherName: details.name || c.otherUser?.displayName || 'Unknown',
          otherPhoto: details.photo || c.otherUser?.photoURL || null,
          unreadCount: c.unreadCount?.[uid] || 0,
          timeLabel: formatMessageTime(c.lastMessage?.timestamp),
        };
      });
      setConversations(enriched);
      setLoading(false);
    });

    return unsubscribe;
  }, [uid]);

  return { conversations, loading };
}
