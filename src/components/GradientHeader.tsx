import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, gradients, radii, spacing, typography } from '@/theme';

interface GradientHeaderProps {
  title: string;
  greeting?: string;
  subtitle?: string;
  onBack?: () => void;
  left?: React.ReactNode;
  right?: React.ReactNode;
  compact?: boolean;
  children?: React.ReactNode;
}

export function GradientHeader({
  title,
  greeting,
  subtitle,
  onBack,
  left,
  right,
  compact = false,
  children,
}: GradientHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <LinearGradient
      colors={gradients.hero}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[
        styles.header,
        { paddingTop: insets.top + spacing.md },
        compact ? styles.compactPad : styles.homePad,
      ]}
    >
      <View style={styles.topRow}>
        {onBack ? (
          <Pressable onPress={onBack} style={styles.circleBtn} accessibilityLabel="Go back">
            <Feather name="chevron-left" size={22} color={colors.onPrimary} />
          </Pressable>
        ) : left ? (
          left
        ) : greeting ? (
          <Text style={styles.greeting}>{greeting}</Text>
        ) : (
          <View />
        )}
        {compact && onBack ? <Text style={styles.compactTitle}>{title}</Text> : null}
        <View style={styles.rightSlot}>{right}</View>
      </View>

      {!compact ? (
        <View style={styles.titleBlock}>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      ) : null}

      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: spacing.xl,
    borderBottomLeftRadius: radii.xxl,
    borderBottomRightRadius: radii.xxl,
  },
  homePad: { paddingBottom: spacing.xxxl + spacing.lg },
  compactPad: { paddingBottom: spacing.lg },
  topRow: { flexDirection: 'row', alignItems: 'center', minHeight: 44 },
  greeting: { ...typography.label, color: 'rgba(255,255,255,0.85)', flex: 1 },
  compactTitle: {
    fontSize: 18,
    fontFamily: fonts.bold,
    color: colors.onPrimary,
    marginLeft: spacing.md,
    flex: 1,
  },
  rightSlot: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginLeft: 'auto' },
  circleBtn: {
    width: 40,
    height: 40,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBlock: { marginTop: spacing.md },
  title: { fontSize: 30, fontFamily: fonts.extrabold, color: colors.onPrimary, lineHeight: 36 },
  subtitle: { ...typography.body, color: 'rgba(255,255,255,0.82)', marginTop: 2 },
});
