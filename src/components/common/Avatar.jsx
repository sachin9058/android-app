import React, { useEffect, useRef } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { getAvatarColors, getInitials } from '../../utils/avatarUtils';
import { useTheme } from '../../context/ThemeContext';

export default function Avatar({ user, size = 44, showOnline = false, style }) {
  const { theme } = useTheme();
  const scale = useSharedValue(0);
  const colors = getAvatarColors(user?.uid);
  const initials = getInitials(user?.displayName || user?.name || '?');

  useEffect(() => {
    scale.value = withSpring(1, { damping: 12 });
  }, []);

  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <Animated.View style={[animStyle, style]}>
      <View
        style={[
          styles.container,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: colors[0],
          },
        ]}
      >
        {user?.photoURL ? (
          <Image
            source={{ uri: user.photoURL }}
            style={{ width: size, height: size, borderRadius: size / 2 }}
          />
        ) : (
          <Text
            style={[
              styles.initials,
              { fontSize: size * 0.38, color: '#FFFFFF' },
            ]}
          >
            {initials}
          </Text>
        )}
      </View>

      {showOnline && (
        <View
          style={[
            styles.onlineDot,
            {
              width: size * 0.28,
              height: size * 0.28,
              borderRadius: size * 0.14,
              borderColor: theme.background,
              backgroundColor: user?.isOnline ? theme.success : theme.textMuted,
            },
          ]}
        />
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  initials: {
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  onlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    borderWidth: 2,
  },
});
