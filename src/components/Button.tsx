import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, fonts, gradients, radii, spacing } from '@/theme';

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost';

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  loading?: boolean;
  disabled?: boolean;
  iconName?: keyof typeof Feather.glyphMap;
  style?: ViewStyle;
}

const GRADIENT: Partial<Record<Variant, readonly [string, string]>> = {
  primary: gradients.primary,
  danger: gradients.danger,
};

const SOLID_BG: Record<Variant, string> = {
  primary: colors.primary,
  danger: colors.danger,
  secondary: colors.surfaceInput,
  ghost: colors.transparent,
};

const FG: Record<Variant, string> = {
  primary: colors.onPrimary,
  danger: colors.onPrimary,
  secondary: colors.textPrimary,
  ghost: colors.textSecondary,
};

const GLOW: Partial<Record<Variant, string>> = {
  primary: colors.primary,
  danger: colors.danger,
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  iconName,
  style,
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const gradient = GRADIENT[variant];
  const glow = GLOW[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: SOLID_BG[variant] },
        variant === 'secondary' && styles.bordered,
        glow ? { shadowColor: glow, ...styles.glow } : null,
        pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {gradient ? (
        <LinearGradient
          colors={gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[StyleSheet.absoluteFill, styles.gradient]}
        />
      ) : null}
      {loading ? (
        <ActivityIndicator color={FG[variant]} />
      ) : (
        <View style={styles.content}>
          {iconName ? (
            <Feather name={iconName} size={18} color={FG[variant]} style={styles.icon} />
          ) : null}
          <Text style={[styles.label, { color: FG[variant] }]}>{label}</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 54,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    overflow: 'visible',
  },
  gradient: { borderRadius: radii.md },
  bordered: { borderWidth: 1, borderColor: colors.borderStrong },
  glow: {
    shadowOpacity: 0.45,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  content: { flexDirection: 'row', alignItems: 'center' },
  icon: { marginRight: spacing.sm },
  label: { fontSize: 15, fontFamily: fonts.bold },
  pressed: { transform: [{ scale: 0.98 }], opacity: 0.92 },
  disabled: { opacity: 0.5 },
});
