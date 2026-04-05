import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

export default function Badge({ count, size = 20, style }) {
  const { theme } = useTheme();
  if (!count || count <= 0) return null;

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: theme.primary,
          minWidth: size,
          height: size,
          borderRadius: size / 2,
          paddingHorizontal: count > 9 ? 5 : 0,
        },
        style,
      ]}
    >
      <Text style={[styles.text, { fontSize: size * 0.55 }]}>
        {count > 99 ? '99+' : count}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#FFFFFF',
    fontWeight: '700',
    textAlign: 'center',
  },
});
