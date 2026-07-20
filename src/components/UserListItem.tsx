import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { colors, fonts, radii, spacing, typography } from '@/theme';
import { User } from '@/types';
import { Avatar } from './Avatar';
import { RoleBadge } from './Badge';

interface UserListItemProps {
  user: User;
  onPress: (user: User) => void;
  isCurrentUser?: boolean;
}

function UserListItemComponent({ user, onPress, isCurrentUser = false }: UserListItemProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => onPress(user)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Avatar name={user.fullName} />
      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>
            {user.fullName}
          </Text>
          {isCurrentUser ? (
            <View style={styles.youTag}>
              <Text style={styles.youText}>You</Text>
            </View>
          ) : null}
        </View>
        <Text style={styles.email} numberOfLines={1}>
          {user.emailAddress}
        </Text>
      </View>
      <View style={styles.trailing}>
        <RoleBadge role={user.role} />
        <View style={styles.chevron}>
          <Feather name="chevron-right" size={18} color={colors.textSecondary} />
        </View>
      </View>
    </Pressable>
  );
}

export const UserListItem = React.memo(UserListItemComponent);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  pressed: { opacity: 0.7, transform: [{ scale: 0.99 }] },
  info: { flex: 1, marginLeft: spacing.md },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  youTag: {
    backgroundColor: colors.primarySubtle,
    borderRadius: radii.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 1,
  },
  youText: { fontSize: 10, fontFamily: fonts.semibold, color: colors.onSubtle },
  name: { ...typography.bodyMedium, color: colors.textPrimary, flexShrink: 1 },
  email: { ...typography.caption, color: colors.textSecondary, marginTop: 2 },
  trailing: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  chevron: {
    width: 28,
    height: 28,
    borderRadius: radii.pill,
    backgroundColor: colors.surfaceInput,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
