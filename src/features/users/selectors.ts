import type { RootState } from '@/store';

export const selectUsersState = (s: RootState) => s.users;
export const selectUsers = (s: RootState) => s.users.items;
export const selectUsersMeta = (s: RootState) => s.users.meta;
export const selectUsersListStatus = (s: RootState) => s.users.listStatus;
export const selectUsersListError = (s: RootState) => s.users.listError;
export const selectUserFilters = (s: RootState) => s.users.filters;
export const selectUserDetail = (s: RootState) => s.users.detail;
export const selectUserDetailStatus = (s: RootState) => s.users.detailStatus;
export const selectUserDetailError = (s: RootState) => s.users.detailError;
export const selectUsersMutation = (s: RootState) => s.users.mutation;
export const selectLastSyncedAt = (s: RootState) => s.users.lastSyncedAt;
