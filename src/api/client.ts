import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { API_BASE_URL, REQUEST_TIMEOUT_MS } from '@/config/env';
import { ApiErrorBody } from '@/types';
import { clearAccessToken, getAccessTokenSync, setAccessToken } from './tokenStorage';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: REQUEST_TIMEOUT_MS,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

const refreshClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: REQUEST_TIMEOUT_MS,
  withCredentials: true,
});

let onUnauthorized: (() => void) | null = null;

export function setOnUnauthorized(cb: (() => void) | null): void {
  onUnauthorized = cb;
}

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getAccessTokenSync();
  if (token) config.headers.set('Authorization', `Bearer ${token}`);
  return config;
});

let refreshPromise: Promise<string | null> | null = null;

async function refreshAccessToken(): Promise<string | null> {
  if (!refreshPromise) {
    refreshPromise = refreshClient
      .post('/auth/refresh')
      .then((res) => {
        const token: string | undefined = res.data?.data?.accessToken;
        if (token) {
          void setAccessToken(token);
          return token;
        }
        return null;
      })
      .catch(() => null);
  }
  const result = await refreshPromise;
  refreshPromise = null;
  return result;
}

api.interceptors.response.use(
  (response) => {
    const rotated = response.headers?.['x-access-token'];
    if (rotated) void setAccessToken(rotated);
    return response;
  },
  async (error: AxiosError) => {
    const original = error.config as (InternalAxiosRequestConfig & { _retry?: boolean }) | undefined;
    const status = error.response?.status;
    const url = original?.url ?? '';
    const isAuthCall = url.includes('/auth/login') || url.includes('/auth/refresh');

    if (status === 401 && original && !original._retry && !isAuthCall) {
      original._retry = true;
      const newToken = await refreshAccessToken();
      if (newToken) {
        original.headers.set('Authorization', `Bearer ${newToken}`);
        return api(original);
      }
      await clearAccessToken();
      onUnauthorized?.();
    }
    return Promise.reject(error);
  },
);

export function getApiErrorMessage(error: unknown, fallback = 'Something went wrong'): string {
  const err = error as AxiosError<ApiErrorBody>;
  const serverMsg = err?.response?.data?.error?.message;
  if (serverMsg) return serverMsg;
  if (err?.message === 'Network Error') return 'No connection. Check your internet and try again.';
  if (err?.code === 'ECONNABORTED') return 'The server took too long to respond. Try again.';
  return fallback;
}
