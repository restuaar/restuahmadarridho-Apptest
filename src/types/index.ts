export type Role = 'admin' | 'user';

export interface User {
  userId: string;
  fullName: string;
  accountNumber: string;
  emailAddress: string;
  registrationNumber: string;
  role: Role;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateUserInput {
  fullName: string;
  accountNumber: string;
  emailAddress: string;
  registrationNumber: string;
  role: Role;
}

export type UpdateUserInput = Partial<CreateUserInput>;

export interface Account {
  accountId: string;
  userName: string;
  userId: string;
  lastLoginDateTime?: string;
}

export interface CreateAccountInput {
  userName: string;
  password: string;
  userId: string;
}

export interface UserQuery {
  fullName?: string;
  role?: Role;
  emailAddress?: string;
  accountNumber?: string;
  registrationNumber?: string;
  sort?: string;
  order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
}

export interface ApiSuccess<T> {
  success: true;
  data: T;
  meta?: PaginationMeta;
}

export interface ApiErrorBody {
  success: false;
  error: { code: string; message: string; details?: unknown };
}

export type Status = 'idle' | 'loading' | 'succeeded' | 'failed';
