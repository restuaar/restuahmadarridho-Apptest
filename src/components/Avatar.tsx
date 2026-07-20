import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, fonts, gradients, radii } from '@/theme';
import { initialsOf } from '@/utils/initials';

interface AvatarProps {
  name: string;
  size?: number;
}

export function Avatar({ name, size = 44 }: AvatarProps) {
  return (
    <View style={[styles.wrap, { width: size, height: size }]}>
      <LinearGradient
        colors={gradients.avatar}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.circle, { width: size, height: size, borderRadius: radii.pill }]}
      >
        <Text style={[styles.text, { fontSize: size * 0.36 }]}>{initialsOf(name)}</Text>
      </LinearGradient>
    </View>
  );
}

export { initialsOf };

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center' },
  circle: { alignItems: 'center', justifyContent: 'center' },
  text: { color: colors.onPrimary, fontFamily: fonts.bold },
});
