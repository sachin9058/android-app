import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Text,
  Keyboard,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { useTypingAssistant } from '../../hooks/useTypingAssistant';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export default function ChatInput({
  onSend,
  onAttach,
  onVoice,
  conversationMessages = [],
  disabled = false,
}) {
  const { theme } = useTheme();
  const [text, setText] = useState('');
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);
  const sendScale = useSharedValue(0);

  const { suggestion, acceptSuggestion } = useTypingAssistant(text, conversationMessages);

  const sendAnimStyle = useAnimatedStyle(() => ({
    transform: [{ scale: sendScale.value }],
    opacity: sendScale.value,
  }));

  const handleTextChange = (val) => {
    setText(val);
    sendScale.value = withSpring(val.trim() ? 1 : 0, { damping: 12 });
  };

  const handleSend = useCallback(() => {
    if (!text.trim()) return;
    onSend(text.trim());
    setText('');
    sendScale.value = withSpring(0, { damping: 12 });
  }, [text, onSend]);

  const handleAcceptSuggestion = () => {
    const full = acceptSuggestion();
    setText(full);
  };

  const hasText = text.trim().length > 0;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.surface, borderTopColor: theme.border },
      ]}
    >
      {/* Ghost suggestion text */}
      {suggestion && focused && (
        <TouchableOpacity
          onPress={handleAcceptSuggestion}
          style={[styles.suggestionBar, { backgroundColor: theme.surfaceAlt }]}
        >
          <Ionicons name="sparkles" size={12} color={theme.primary} />
          <Text style={[styles.suggestionText, { color: theme.primary }]} numberOfLines={1}>
            {text + suggestion}
          </Text>
          <Text style={[styles.tabHint, { color: theme.textMuted }]}>tap to use</Text>
        </TouchableOpacity>
      )}

      <View style={styles.row}>
        {/* Attach */}
        <TouchableOpacity
          onPress={onAttach}
          style={[styles.iconBtn, { backgroundColor: theme.surfaceAlt }]}
          disabled={disabled}
        >
          <Ionicons name="attach" size={20} color={theme.textSecondary} />
        </TouchableOpacity>

        {/* Input field */}
        <View
          style={[
            styles.inputWrap,
            {
              backgroundColor: theme.inputBackground,
              borderColor: focused ? theme.primary : theme.inputBorder,
              borderWidth: focused ? 1.5 : 1,
              shadowColor: focused ? theme.primary : 'transparent',
              shadowOffset: { width: 0, height: 0 },
              shadowOpacity: focused ? 0.25 : 0,
              shadowRadius: 8,
              elevation: focused ? 3 : 0,
            },
          ]}
        >
          <TextInput
            ref={inputRef}
            style={[styles.input, { color: theme.text }]}
            value={text}
            onChangeText={handleTextChange}
            placeholder="Message…"
            placeholderTextColor={theme.inputPlaceholder}
            multiline
            maxLength={2000}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            editable={!disabled}
          />
        </View>

        {/* Voice / Send button */}
        {hasText ? (
          <AnimatedTouchable
            onPress={handleSend}
            style={[styles.sendBtn, { backgroundColor: theme.primary }, sendAnimStyle]}
            disabled={disabled}
          >
            <Ionicons name="send" size={18} color="#FFFFFF" />
          </AnimatedTouchable>
        ) : (
          <TouchableOpacity
            onPress={onVoice}
            style={[styles.iconBtn, { backgroundColor: theme.surfaceAlt }]}
            disabled={disabled}
          >
            <Ionicons name="mic-outline" size={20} color={theme.textSecondary} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: Platform.OS === 'ios' ? 20 : 8,
    borderTopWidth: 1,
  },
  suggestionBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 12,
    marginTop: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    gap: 6,
  },
  suggestionText: {
    flex: 1,
    fontSize: 13,
    fontStyle: 'italic',
  },
  tabHint: {
    fontSize: 10,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 10,
    paddingVertical: 8,
    gap: 8,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputWrap: {
    flex: 1,
    borderRadius: 22,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === 'ios' ? 10 : 2,
    maxHeight: 120,
  },
  input: {
    fontSize: 15,
    lineHeight: 21,
    maxHeight: 100,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 5,
  },
});
