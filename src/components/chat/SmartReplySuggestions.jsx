import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  FadeIn,
  FadeOut,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';

export default function SmartReplySuggestions({ suggestions, onSelect, onDismiss, loading }) {
  const { theme } = useTheme();
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(10);

  useEffect(() => {
    if (suggestions?.length > 0) {
      opacity.value = withTiming(1, { duration: 200 });
      translateY.value = withSpring(0, { damping: 12 });
    } else {
      opacity.value = withTiming(0, { duration: 150 });
      translateY.value = withTiming(8, { duration: 150 });
    }
  }, [suggestions]);

  const animStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  if (!suggestions?.length && !loading) return null;

  return (
    <Animated.View style={[styles.container, animStyle]}>
      {loading ? (
        <View style={[styles.chip, { backgroundColor: theme.surfaceAlt }]}>
          <Ionicons name="sparkles" size={12} color={theme.primary} />
          <Text style={[styles.chipText, { color: theme.textMuted }]}>Generating…</Text>
        </View>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
        >
          <View style={[styles.aiTag, { backgroundColor: `${theme.primary}20` }]}>
            <Ionicons name="sparkles" size={11} color={theme.primary} />
            <Text style={[styles.aiTagText, { color: theme.primary }]}>AI</Text>
          </View>
          {suggestions.map((s, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => onSelect(s)}
              style={[
                styles.chip,
                {
                  backgroundColor: theme.surfaceAlt,
                  borderColor: theme.border,
                },
              ]}
              activeOpacity={0.7}
            >
              <Text style={[styles.chipText, { color: theme.text }]}>{s}</Text>
            </TouchableOpacity>
          ))}
          {onDismiss && (
            <TouchableOpacity onPress={onDismiss} style={styles.dismissBtn}>
              <Ionicons name="close" size={14} color={theme.textMuted} />
            </TouchableOpacity>
          )}
        </ScrollView>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  scroll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingRight: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    gap: 5,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '500',
  },
  aiTag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 3,
  },
  aiTagText: {
    fontSize: 10,
    fontWeight: '700',
  },
  dismissBtn: {
    padding: 6,
  },
});
