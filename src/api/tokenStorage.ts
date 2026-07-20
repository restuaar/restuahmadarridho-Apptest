import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '@/config/env';

let accessTokenInMemory: string | null = null;

export function getAccessTokenSync(): string | null {
  return accessTokenInMemory;
}

export async function setAccessToken(token: string): Promise<void> {
  accessTokenInMemory = token;
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.accessToken, token);
  } catch {}
}

export async function clearAccessToken(): Promise<void> {
  accessTokenInMemory = null;
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.accessToken);
  } catch {}
}

export async function loadAccessToken(): Promise<string | null> {
  try {
    const token = await AsyncStorage.getItem(STORAGE_KEYS.accessToken);
    accessTokenInMemory = token;
    return token;
  } catch {
    return null;
  }
}
