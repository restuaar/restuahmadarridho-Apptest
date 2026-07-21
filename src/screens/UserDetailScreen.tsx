import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AuroraBackground } from '@/components/AuroraBackground';
import { GradientHeader } from '@/components/GradientHeader';
import { Avatar } from '@/components/Avatar';
import { Glow } from '@/components/Glow';
import { RoleBadge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { ConfirmSheet } from '@/components/ConfirmSheet';
import { colors, radii, spacing, typography } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { deleteUserRequest, fetchUserDetail, resetMutation } from '@/features/users/usersSlice';
import {
  selectUserDetail,
  selectUserDetailError,
  selectUserDetailStatus,
  selectUsersMutation,
} from '@/features/users/selectors';
import { selectIsAdmin, selectPrincipal } from '@/features/auth/selectors';
import { AppScreenProps } from '@/navigation/types';

function formatDate(iso?: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' });
}

export function UserDetailScreen({ route, navigation }: AppScreenProps<'UserDetail'>) {
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();
  const { userId, fullName } = route.params;
  const detail = useAppSelector(selectUserDetail);
  const status = useAppSelector(selectUserDetailStatus);
  const error = useAppSelector(selectUserDetailError);
  const mutation = useAppSelector(selectUsersMutation);
  const isAdmin = useAppSelector(selectIsAdmin);
  const principal = useAppSelector(selectPrincipal);

  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const user = detail?.userId === userId ? detail : undefined;
  const isSelf = !!user && principal?.userId === user.userId;
  const canEdit = isAdmin || isSelf;
  const canDelete = isAdmin;

  useEffect(() => {
    dispatch(resetMutation());
    dispatch(fetchUserDetail(userId));
  }, [dispatch, userId]);

  useEffect(() => {
    if (!deleting) return;
    if (mutation.status === 'succeeded') {
      setDeleting(false);
      navigation.goBack();
    } else if (mutation.status === 'failed') {
      setDeleting(false);
    }
  }, [mutation.status, deleting, navigation]);

  const onConfirmDelete = () => {
    setConfirmDelete(false);
    setDeleting(true);
    dispatch(deleteUserRequest(userId));
  };

  return (
    <View style={styles.root}>
      <AuroraBackground />
      <GradientHeader compact onBack={() => navigation.goBack()} title={fullName ?? 'Details'} />

      {status === 'loading' && !user ? (
        <View style={styles.center}>
          <ActivityIndicator color={colors.primary} size="large" />
        </View>
      ) : !user ? (
        <View style={styles.errorWrap}>
          <EmptyState iconName="alert-triangle" title="Couldn't load user" message={error ?? undefined}>
            <Button label="Try again" iconName="refresh-cw" onPress={() => dispatch(fetchUserDetail(userId))} />
          </EmptyState>
        </View>
      ) : (
        <>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
            <View style={styles.avatarWrap}>
              <Glow size={200} style={styles.avatarGlow} />
              <View style={styles.avatarRing}>
                <Avatar name={user.fullName} size={88} />
              </View>
            </View>
            <Text style={styles.name}>{user.fullName}</Text>
            <View style={styles.badgeWrap}>
              <RoleBadge role={user.role} />
            </View>

            <View style={styles.card}>
              <InfoRow icon="hash" label="Account number" value={user.accountNumber} />
              <Divider />
              <InfoRow icon="mail" label="Email" value={user.emailAddress} />
              <Divider />
              <InfoRow icon="file-text" label="Registration number" value={user.registrationNumber} />
              <Divider />
              <InfoRow icon="shield" label="Role" value={user.role} />
              <Divider />
              <InfoRow icon="calendar" label="Created" value={formatDate(user.createdAt)} />
            </View>

            {mutation.status === 'failed' && mutation.error ? (
              <Text style={styles.mutationError}>{mutation.error}</Text>
            ) : null}
          </ScrollView>

          {canEdit || canDelete ? (
            <View style={[styles.actions, { paddingBottom: insets.bottom + spacing.md }]}>
              {canEdit ? (
                <Button
                  label={isSelf && !isAdmin ? 'Edit my profile' : 'Edit'}
                  variant="secondary"
                  iconName="edit-2"
                  onPress={() => navigation.navigate('UserForm', { user })}
                  style={styles.actionBtn}
                />
              ) : null}
              {canDelete ? (
                <Button
                  label="Delete"
                  variant="danger"
                  iconName="trash-2"
                  onPress={() => setConfirmDelete(true)}
                  style={styles.actionBtn}
                />
              ) : null}
            </View>
          ) : null}
        </>
      )}

      <ConfirmSheet
        visible={confirmDelete}
        title="Delete user?"
        message={`${user?.fullName ?? 'This user'} will be permanently removed. This can't be undone.`}
        confirmLabel="Delete"
        destructive
        loading={deleting}
        onCancel={() => setConfirmDelete(false)}
        onConfirm={onConfirmDelete}
      />
    </View>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.row}>
      <Feather name={icon} size={18} color={colors.textMuted} />
      <View style={styles.rowText}>
        <Text style={styles.rowLabel}>{label}</Text>
        <Text style={styles.rowValue}>{value}</Text>
      </View>
    </View>
  );
}

function Divider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  errorWrap: { flex: 1, justifyContent: 'center', paddingHorizontal: spacing.xl },
  content: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl },
  avatarWrap: {
    alignSelf: 'center',
    width: 88,
    height: 88,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xxl,
  },
  avatarGlow: { position: 'absolute', top: -56, left: -56 },
  avatarRing: {
    padding: 4,
    borderRadius: radii.pill,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  name: { ...typography.title, color: colors.textPrimary, textAlign: 'center', marginTop: spacing.md },
  badgeWrap: { alignItems: 'center', marginTop: spacing.sm },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginTop: spacing.xl,
  },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.md },
  rowText: { marginLeft: spacing.md, flex: 1 },
  rowLabel: { ...typography.caption, color: colors.textSecondary },
  rowValue: { ...typography.body, color: colors.textPrimary, marginTop: 2 },
  divider: { height: 1, backgroundColor: colors.border },
  mutationError: { ...typography.label, color: colors.danger, marginTop: spacing.lg, textAlign: 'center' },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
  },
  actionBtn: { flex: 1 },
});
