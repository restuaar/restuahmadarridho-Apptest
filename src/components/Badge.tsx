import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radii, spacing, typography } from '@/theme';
import { Role } from '@/types';

interface RoleBadgeProps {
  role: Role;
}

export function RoleBadge({ role }: RoleBadgeProps) {
  const isAdmin = role === 'admin';
  return (
    <View style={[styles.badge, isAdmin ? styles.admin : styles.user]}>
      <Text style={[styles.text, { color: isAdmin ? colors.onSubtle : colors.textSecondary }]}>
        {role}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radii.sm,
    alignSelf: 'flex-start',
  },
  admin: { backgroundColor: colors.primarySubtle },
  user: { backgroundColor: colors.surfaceInput },
  text: { ...typography.caption, fontFamily: fonts.semibold },
});
