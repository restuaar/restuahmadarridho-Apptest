import { api } from './client';
import {
  CreateUserInput,
  PaginationMeta,
  UpdateUserInput,
  User,
  UserQuery,
} from '@/types';

function cleanParams(query: UserQuery): Record<string, string | number> {
  const out: Record<string, string | number> = {};
  (Object.keys(query) as (keyof UserQuery)[]).forEach((key) => {
    const value = query[key];
    if (value === undefined || value === null) return;
    if (typeof value === 'string' && value.trim() === '') return;
    out[key] = value as string | number;
  });
  return out;
}

export async function fetchUsers(
  query: UserQuery = {},
): Promise<{ data: User[]; meta?: PaginationMeta }> {
  const res = await api.get('/users', { params: cleanParams(query) });
  return { data: res.data.data as User[], meta: res.data.meta as PaginationMeta | undefined };
}

export async function fetchUserById(userId: string): Promise<User> {
  const res = await api.get(`/users/${userId}`);
  return res.data.data as User;
}

export async function createUser(input: CreateUserInput): Promise<User> {
  const res = await api.post('/users', input);
  return res.data.data as User;
}

export async function updateUser(userId: string, input: UpdateUserInput): Promise<User> {
  const res = await api.patch(`/users/${userId}`, input);
  return res.data.data as User;
}

export async function deleteUser(userId: string): Promise<void> {
  await api.delete(`/users/${userId}`);
}
