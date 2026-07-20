import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { User } from '@/types';

export type AuthStackParamList = {
  Login: undefined;
};

export type AppStackParamList = {
  UserList: undefined;
  UserDetail: { userId: string; fullName?: string };
  UserForm: { user?: User } | undefined;
};

export type AppScreenProps<T extends keyof AppStackParamList> = NativeStackScreenProps<
  AppStackParamList,
  T
>;

export type AuthScreenProps<T extends keyof AuthStackParamList> = NativeStackScreenProps<
  AuthStackParamList,
  T
>;
