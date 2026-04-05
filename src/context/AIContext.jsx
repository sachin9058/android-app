import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AIContext = createContext(null);
const AI_SETTINGS_KEY = '@aura_chat_ai_settings';

const DEFAULT_SETTINGS = {
  smartReplies: true,
  typingAssistant: true,
  autoReply: false,
  summarization: true,
};

export function AIProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(AI_SETTINGS_KEY).then((stored) => {
      if (stored) {
        try {
          setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(stored) });
        } catch (_) {}
      }
      setLoaded(true);
    });
  }, []);

  const updateSetting = async (key, value) => {
    const next = { ...settings, [key]: value };
    setSettings(next);
    await AsyncStorage.setItem(AI_SETTINGS_KEY, JSON.stringify(next));
  };

  const toggleSetting = (key) => updateSetting(key, !settings[key]);

  return (
    <AIContext.Provider value={{ ...settings, updateSetting, toggleSetting, loaded }}>
      {children}
    </AIContext.Provider>
  );
}

export function useAI() {
  const ctx = useContext(AIContext);
  if (!ctx) throw new Error('useAI must be used within AIProvider');
  return ctx;
}
