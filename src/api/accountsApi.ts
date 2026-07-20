import { api } from './client';
import { Account, CreateAccountInput } from '@/types';

export async function createAccount(input: CreateAccountInput): Promise<Account> {
  const res = await api.post('/accounts', input);
  return res.data.data as Account;
}

export async function deleteAccount(accountId: string): Promise<void> {
  await api.delete(`/accounts/${accountId}`);
}
