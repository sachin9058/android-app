import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  FadeInDown,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { formatFullTime } from '../../utils/dateUtils';

export default function MessageBubble({ message, isMe, onLongPress, showAvatar }) {
  const { theme } = useTheme();
  const scale = useSharedValue(0.85);
  const opacity = useSharedValue(0);

  useEffect(() => {
    scale.value = withSpring(1, { damping: 14, stiffness: 120 });
    opacity.value = withTiming(1, { duration: 200 });
  }, []);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const isAI = message.isAI;
  const timeStr = formatFullTime(message.timestamp);

  const bubbleBg = isMe
    ? theme.primary
    : isAI
    ? theme.bubbleAI
    : theme.bubbleReceived;

  const textColor = isMe
    ? '#FFFFFF'
    : theme.text;

  return (
    <Animated.View
      style={[
        styles.row,
        isMe ? styles.rowRight : styles.rowLeft,
        animStyle,
      ]}
    >
      {/* AI icon for AI messages */}
      {isAI && !isMe && (
        <View style={[styles.aiIcon, { backgroundColor: theme.primary }]}>
          <Ionicons name="sparkles" size={12} color="#FFFFFF" />
        </View>
      )}

      <TouchableOpacity
        onLongPress={onLongPress}
        activeOpacity={0.8}
        style={[
          styles.bubble,
          {
            backgroundColor: bubbleBg,
            borderColor: isAI ? theme.bubbleAIBorder : 'transparent',
            borderWidth: isAI ? 1 : 0,
            alignSelf: isMe ? 'flex-end' : 'flex-start',
            borderTopLeftRadius: isMe ? 18 : 4,
            borderTopRightRadius: isMe ? 4 : 18,
            borderBottomLeftRadius: 18,
            borderBottomRightRadius: 18,
            shadowColor: isMe ? theme.primary : 'transparent',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: isMe ? 0.3 : 0,
            shadowRadius: 8,
            elevation: isMe ? 4 : 0,
          },
        ]}
      >
        {/* Image message */}
        {message.imageUrl && (
          <Image
            source={{ uri: message.imageUrl }}
            style={styles.image}
            resizeMode="cover"
          />
        )}

        {/* Text */}
        {!!message.text && (
          <Text style={[styles.text, { color: textColor }]}>
            {message.text}
          </Text>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          {isAI && (
            <Text style={[styles.aiLabel, { color: isMe ? 'rgba(255,255,255,0.7)' : theme.accent }]}>
              ✦ AI
            </Text>
          )}
          <Text style={[styles.time, { color: isMe ? 'rgba(255,255,255,0.65)' : theme.textMuted }]}>
            {timeStr}
          </Text>
          {isMe && <StatusIcon status={message.status} />}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

function StatusIcon({ status }) {
  const icons = {
    sent: { name: 'checkmark', color: 'rgba(255,255,255,0.6)' },
    delivered: { name: 'checkmark-done', color: 'rgba(255,255,255,0.6)' },
    read: { name: 'checkmark-done', color: '#00D4FF' },
  };
  const icon = icons[status] || icons.sent;
  return <Ionicons name={icon.name} size={13} color={icon.color} style={{ marginLeft: 3 }} />;
}

const styles = StyleSheet.create({
  row: {
    marginVertical: 2,
    paddingHorizontal: 12,
    maxWidth: '85%',
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
  },
  rowLeft: { alignSelf: 'flex-start' },
  rowRight: { alignSelf: 'flex-end' },
  aiIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bubble: {
    padding: 12,
    paddingBottom: 8,
    maxWidth: '100%',
  },
  image: {
    width: 200,
    height: 150,
    borderRadius: 10,
    marginBottom: 6,
  },
  text: {
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '400',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 3,
    marginTop: 4,
  },
  time: {
    fontSize: 10,
    fontWeight: '500',
  },
  aiLabel: {
    fontSize: 10,
    fontWeight: '700',
    marginRight: 3,
  },
});
