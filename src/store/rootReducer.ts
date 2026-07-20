import { combineReducers } from '@reduxjs/toolkit';
import authReducer from '@/features/auth/authSlice';
import usersReducer from '@/features/users/usersSlice';

export const rootReducer = combineReducers({
  auth: authReducer,
  users: usersReducer,
});

export type AppReducerState = ReturnType<typeof rootReducer>;
