import { api } from './client';
import { clearAccessToken, setAccessToken } from './tokenStorage';

export async function login(userName: string, password: string): Promise<string> {
  const res = await api.post('/auth/login', { userName, password });
  const token: string | undefined = res.data?.data?.accessToken;
  if (!token) throw new Error('Login failed');
  await setAccessToken(token);
  return token;
}

export async function refresh(): Promise<string> {
  const res = await api.post('/auth/refresh');
  const token: string | undefined = res.data?.data?.accessToken;
  if (!token) throw new Error('Session expired');
  await setAccessToken(token);
  return token;
}

export async function logout(): Promise<void> {
  try {
    await api.post('/auth/logout');
  } finally {
    await clearAccessToken();
  }
}
