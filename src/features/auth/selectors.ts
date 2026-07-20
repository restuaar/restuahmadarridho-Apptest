import type { RootState } from '@/store';

export const selectAuth = (s: RootState) => s.auth;
export const selectIsAuthenticated = (s: RootState) => s.auth.isAuthenticated;
export const selectAuthStatus = (s: RootState) => s.auth.status;
export const selectAuthError = (s: RootState) => s.auth.error;
export const selectPrincipal = (s: RootState) => s.auth.principal;
export const selectBootstrapped = (s: RootState) => s.auth.bootstrapped;
export const selectIsAdmin = (s: RootState) => s.auth.principal?.role === 'admin';
