import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { colors } from '@/theme';

interface GlowProps {
  size?: number;
  color?: string;
  style?: ViewStyle;
}

export function Glow({ size = 240, color = colors.primary, style }: GlowProps) {
  const ring = (scale: number, opacity: number) => ({
    position: 'absolute' as const,
    width: size * scale,
    height: size * scale,
    borderRadius: (size * scale) / 2,
    backgroundColor: color,
    opacity,
  });
  return (
    <View pointerEvents="none" style={[styles.wrap, { width: size, height: size }, style]}>
      <View style={ring(1, 0.05)} />
      <View style={ring(0.72, 0.08)} />
      <View style={ring(0.46, 0.13)} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center' },
});
