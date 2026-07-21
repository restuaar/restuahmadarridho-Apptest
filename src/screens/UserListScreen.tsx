import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { AuroraBackground } from '@/components/AuroraBackground';
import { GradientHeader } from '@/components/GradientHeader';
import { UserListItem } from '@/components/UserListItem';
import { SkeletonRow } from '@/components/SkeletonRow';
import { EmptyState } from '@/components/EmptyState';
import { OfflineBanner } from '@/components/OfflineBanner';
import { Chip } from '@/components/Chip';
import { Button } from '@/components/Button';
import { ConfirmSheet } from '@/components/ConfirmSheet';
import { colors, fonts, radii, spacing, typography } from '@/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { useNetworkStatus } from '@/hooks/useNetworkStatus';
import { fetchUsersRequest, setRoleFilter, setSearch } from '@/features/users/usersSlice';
import {
  selectUserFilters,
  selectUsers,
  selectUsersListError,
  selectUsersListStatus,
  selectUsersMeta,
} from '@/features/users/selectors';
import { logoutRequest } from '@/features/auth/authSlice';
import { selectIsAdmin, selectPrincipal } from '@/features/auth/selectors';
import { RoleFilter } from '@/features/users/usersSlice';
import { User } from '@/types';
import { initialsOf } from '@/utils/initials';
import { AppScreenProps } from '@/navigation/types';

const ROLE_TABS: { label: string; value: RoleFilter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Admin', value: 'admin' },
  { label: 'User', value: 'user' },
];

function HeroStat({ label, value }: { label: string; value: number }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function SearchInput({ value, onChangeText }: { value: string; onChangeText: (v: string) => void }) {
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder="Search by name"
      placeholderTextColor={colors.textMuted}
      style={styles.searchInput}
      autoCapitalize="none"
      returnKeyType="search"
    />
  );
}

export function UserListScreen({ navigation }: AppScreenProps<'UserList'>) {
  const dispatch = useAppDispatch();
  const users = useAppSelector(selectUsers);
  const meta = useAppSelector(selectUsersMeta);
  const status = useAppSelector(selectUsersListStatus);
  const error = useAppSelector(selectUsersListError);
  const filters = useAppSelector(selectUserFilters);
  const isAdmin = useAppSelector(selectIsAdmin);
  const principal = useAppSelector(selectPrincipal);
  const currentUserId = principal?.userId;
  const { isOnline } = useNetworkStatus();

  const [searchText, setSearchText] = useState(filters.search);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const debouncedSearch = useDebouncedValue(searchText, 400);

  useEffect(() => {
    dispatch(setSearch(debouncedSearch));
  }, [debouncedSearch, dispatch]);

  useEffect(() => {
    dispatch(fetchUsersRequest());
  }, [debouncedSearch, filters.role, dispatch]);

  const onSelectRole = (role: RoleFilter) => dispatch(setRoleFilter(role));
  const onRefresh = useCallback(() => dispatch(fetchUsersRequest()), [dispatch]);
  const openDetail = useCallback(
    (user: User) => navigation.navigate('UserDetail', { userId: user.userId, fullName: user.fullName }),
    [navigation],
  );

  const adminCount = useMemo(() => users.filter((u) => u.role === 'admin').length, [users]);
  const memberCount = users.length - adminCount;
  const total = meta?.total ?? users.length;

  const isInitialLoading = status === 'loading' && users.length === 0;
  const isRefreshing = status === 'loading' && users.length > 0;
  const showError = status === 'failed' && users.length === 0;

  const goToProfile = () => {
    if (currentUserId) {
      navigation.navigate('UserDetail', { userId: currentUserId, fullName: principal?.fullName });
    }
  };

  const identity = (
    <Pressable style={styles.identity} onPress={goToProfile} accessibilityLabel="Your profile">
      <View style={styles.identityAvatar}>
        <Text style={styles.identityInitials}>{initialsOf(principal?.fullName ?? 'You')}</Text>
      </View>
      <View style={styles.identityText}>
        <Text style={styles.identityGreeting}>Welcome back</Text>
        <View style={styles.identityNameRow}>
          <Text style={styles.identityName} numberOfLines={1}>
            {principal?.fullName ?? 'Your profile'}
          </Text>
          {principal?.role ? (
            <View style={styles.identityRole}>
              <Text style={styles.identityRoleText}>{principal.role}</Text>
            </View>
          ) : null}
        </View>
      </View>
    </Pressable>
  );

  const hero = (
    <GradientHeader
      left={identity}
      title="Users"
      subtitle={`${total} ${total === 1 ? 'person' : 'people'} in your team`}
      right={
        <>
          {isAdmin ? (
            <Pressable style={styles.addBtn} onPress={() => navigation.navigate('UserForm')} accessibilityLabel="Add user">
              <Feather name="plus" size={22} color={colors.primary} />
            </Pressable>
          ) : null}
          <Pressable style={styles.glassBtn} onPress={() => setConfirmLogout(true)} accessibilityLabel="Log out">
            <Feather name="log-out" size={18} color={colors.onPrimary} />
          </Pressable>
        </>
      }
    >
      <View style={styles.stats}>
        <HeroStat label="Total" value={total} />
        <HeroStat label="Admins" value={adminCount} />
        <HeroStat label="Members" value={memberCount} />
      </View>
    </GradientHeader>
  );

  const filterBar = (
    <View style={styles.filterBar}>
      <OfflineBanner visible={!isOnline} />
      <View style={styles.searchWrap}>
        <Feather name="search" size={18} color={colors.textMuted} />
        <View style={styles.searchInputWrap}>
          <SearchInput value={searchText} onChangeText={setSearchText} />
        </View>
        {searchText.length > 0 ? (
          <Pressable onPress={() => setSearchText('')} hitSlop={8} accessibilityLabel="Clear search">
            <Feather name="x" size={18} color={colors.textMuted} />
          </Pressable>
        ) : null}
      </View>
      <View style={styles.tabs}>
        {ROLE_TABS.map((tab) => (
          <Chip
            key={tab.value}
            label={tab.label}
            active={filters.role === tab.value}
            onPress={() => onSelectRole(tab.value)}
          />
        ))}
      </View>
    </View>
  );

  return (
    <View style={styles.root}>
      <AuroraBackground />
      {hero}

      {isInitialLoading ? (
        <View style={styles.body}>
          {filterBar}
          {[0, 1, 2, 3, 4].map((i) => (
            <SkeletonRow key={i} />
          ))}
        </View>
      ) : showError ? (
        <View style={styles.body}>
          {filterBar}
          <EmptyState iconName="alert-triangle" title="Couldn't load users" message={error ?? undefined}>
            <Button label="Try again" onPress={onRefresh} iconName="refresh-cw" />
          </EmptyState>
        </View>
      ) : (
        <FlatList
          data={users}
          keyExtractor={(item) => item.userId}
          renderItem={({ item }) => (
            <UserListItem user={item} onPress={openDetail} isCurrentUser={item.userId === currentUserId} />
          )}
          ListHeaderComponent={filterBar}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          onRefresh={onRefresh}
          refreshing={isRefreshing}
          ListEmptyComponent={
            <EmptyState
              iconName="users"
              title="No users found"
              message={
                filters.search || filters.role !== 'all'
                  ? 'Try adjusting your filters.'
                  : isAdmin
                    ? 'Add your first user to get started.'
                    : 'There are no users to show yet.'
              }
            >
              {isAdmin && !filters.search && filters.role === 'all' ? (
                <Button label="Add user" iconName="plus" onPress={() => navigation.navigate('UserForm')} />
              ) : undefined}
            </EmptyState>
          }
        />
      )}

      <ConfirmSheet
        visible={confirmLogout}
        title="Log out?"
        message="You'll need to sign in again to manage users."
        confirmLabel="Log out"
        destructive
        onCancel={() => setConfirmLogout(false)}
        onConfirm={() => {
          setConfirmLogout(false);
          dispatch(logoutRequest());
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  identity: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  identityAvatar: {
    width: 42,
    height: 42,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  identityInitials: { fontSize: 15, fontFamily: fonts.bold, color: colors.onPrimary },
  identityText: { flex: 1 },
  identityGreeting: { ...typography.caption, color: 'rgba(255,255,255,0.8)' },
  identityNameRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: 1 },
  identityName: { fontSize: 16, fontFamily: fonts.bold, color: colors.onPrimary, flexShrink: 1 },
  identityRole: {
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderRadius: radii.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 1,
  },
  identityRoleText: { fontSize: 10, fontFamily: fonts.semibold, color: colors.onPrimary },
  glassBtn: {
    width: 40,
    height: 40,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtn: {
    width: 40,
    height: 40,
    borderRadius: radii.pill,
    backgroundColor: colors.onPrimary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stats: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.xl },
  stat: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
  },
  statValue: { fontSize: 22, fontFamily: fonts.bold, color: colors.onPrimary },
  statLabel: { ...typography.caption, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  body: { flex: 1, paddingHorizontal: spacing.xl },
  filterBar: { paddingTop: spacing.lg },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    height: 50,
    marginBottom: spacing.md,
  },
  searchInputWrap: { flex: 1, marginLeft: spacing.sm },
  searchInput: { ...typography.body, color: colors.textPrimary, padding: 0 },
  tabs: { flexDirection: 'row', marginBottom: spacing.lg },
  listContent: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxxl },
});
