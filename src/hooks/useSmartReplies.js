import { useState, useEffect, useRef } from 'react';
import { getSmartReplies } from '../services/aiService';
import { useAI } from '../context/AIContext';

export function useSmartReplies(messages) {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const { smartReplies } = useAI();
  const lastMsgRef = useRef(null);

  useEffect(() => {
    if (!smartReplies || !messages?.length) {
      setSuggestions([]);
      return;
    }

    const lastMsg = messages[messages.length - 1];
    if (!lastMsg || lastMsg.id === lastMsgRef.current) return;
    lastMsgRef.current = lastMsg.id;

    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        const result = await getSmartReplies(messages);
        setSuggestions(result || []);
      } catch (_) {
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [messages, smartReplies]);

  const dismiss = () => setSuggestions([]);

  return { suggestions, loading, dismiss };
}
