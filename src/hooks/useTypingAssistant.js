import { useState, useEffect, useRef } from 'react';
import { getTypingAssistant } from '../services/aiService';
import { useAI } from '../context/AIContext';

export function useTypingAssistant(inputText, context = []) {
  const [suggestion, setSuggestion] = useState('');
  const [loading, setLoading] = useState(false);
  const { typingAssistant } = useAI();
  const debounceRef = useRef(null);

  useEffect(() => {
    if (!typingAssistant || !inputText || inputText.length < 5) {
      setSuggestion('');
      return;
    }

    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        const result = await getTypingAssistant(inputText, context);
        if (result && result.startsWith(inputText)) {
          setSuggestion(result.slice(inputText.length));
        } else {
          setSuggestion('');
        }
      } catch (_) {
        setSuggestion('');
      } finally {
        setLoading(false);
      }
    }, 800);

    return () => clearTimeout(debounceRef.current);
  }, [inputText, typingAssistant]);

  const acceptSuggestion = () => {
    const full = inputText + suggestion;
    setSuggestion('');
    return full;
  };

  return { suggestion, loading, acceptSuggestion };
}
