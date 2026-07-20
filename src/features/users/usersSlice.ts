import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import * as usersApi from '@/api/usersApi';
import { getApiErrorMessage } from '@/api/client';
import {
  CreateUserInput,
  PaginationMeta,
  Role,
  Status,
  UpdateUserInput,
  User,
} from '@/types';
import { logoutDone, sessionEnded } from '@/features/auth/authSlice';

export type RoleFilter = Role | 'all';

export interface CreateUserWithCredentials {
  user: CreateUserInput;
  credentials: { userName: string; password: string };
}

export interface UsersState {
  items: User[];
  meta: PaginationMeta | null;
  listStatus: Status;
  listError: string | null;
  filters: { search: string; role: RoleFilter };
  detail: User | null;
  detailStatus: Status;
  detailError: string | null;
  mutation: { status: Status; error: string | null };
  lastSyncedAt: number | null;
}

export const usersInitialState: UsersState = {
  items: [],
  meta: null,
  listStatus: 'idle',
  listError: null,
  filters: { search: '', role: 'all' },
  detail: null,
  detailStatus: 'idle',
  detailError: null,
  mutation: { status: 'idle', error: null },
  lastSyncedAt: null,
};

export const fetchUserDetail = createAsyncThunk<User, string, { rejectValue: string }>(
  'users/fetchUserDetail',
  async (userId, { rejectWithValue }) => {
    try {
      return await usersApi.fetchUserById(userId);
    } catch (error) {
      return rejectWithValue(getApiErrorMessage(error, 'Failed to load user'));
    }
  },
);

const usersSlice = createSlice({
  name: 'users',
  initialState: usersInitialState,
  reducers: {
    fetchUsersRequest(state) {
      state.listStatus = 'loading';
      state.listError = null;
    },
    fetchUsersSuccess(
      state,
      action: PayloadAction<{ items: User[]; meta?: PaginationMeta }>,
    ) {
      state.listStatus = 'succeeded';
      state.items = action.payload.items;
      state.meta = action.payload.meta ?? null;
      state.lastSyncedAt = Date.now();
    },
    fetchUsersFailure(state, action: PayloadAction<string>) {
      state.listStatus = 'failed';
      state.listError = action.payload;
    },
    setSearch(state, action: PayloadAction<string>) {
      state.filters.search = action.payload;
    },
    setRoleFilter(state, action: PayloadAction<RoleFilter>) {
      state.filters.role = action.payload;
    },
    createUserRequest: {
      reducer(state) {
        state.mutation = { status: 'loading', error: null };
      },
      prepare(payload: CreateUserWithCredentials) {
        return { payload };
      },
    },
    createUserSuccess(state, action: PayloadAction<User>) {
      state.mutation = { status: 'succeeded', error: null };
      state.items = [action.payload, ...state.items];
    },
    createUserFailure(state, action: PayloadAction<string>) {
      state.mutation = { status: 'failed', error: action.payload };
    },
    updateUserRequest: {
      reducer(state) {
        state.mutation = { status: 'loading', error: null };
      },
      prepare(payload: { userId: string; input: UpdateUserInput }) {
        return { payload };
      },
    },
    updateUserSuccess(state, action: PayloadAction<User>) {
      state.mutation = { status: 'succeeded', error: null };
      state.items = state.items.map((u) =>
        u.userId === action.payload.userId ? action.payload : u,
      );
      if (state.detail?.userId === action.payload.userId) state.detail = action.payload;
    },
    updateUserFailure(state, action: PayloadAction<string>) {
      state.mutation = { status: 'failed', error: action.payload };
    },
    deleteUserRequest: {
      reducer(state) {
        state.mutation = { status: 'loading', error: null };
      },
      prepare(userId: string) {
        return { payload: userId };
      },
    },
    deleteUserSuccess(state, action: PayloadAction<string>) {
      state.mutation = { status: 'succeeded', error: null };
      state.items = state.items.filter((u) => u.userId !== action.payload);
    },
    deleteUserFailure(state, action: PayloadAction<string>) {
      state.mutation = { status: 'failed', error: action.payload };
    },
    resetMutation(state) {
      state.mutation = { status: 'idle', error: null };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserDetail.pending, (state) => {
        state.detailStatus = 'loading';
        state.detailError = null;
      })
      .addCase(fetchUserDetail.fulfilled, (state, action) => {
        state.detailStatus = 'succeeded';
        state.detail = action.payload;
      })
      .addCase(fetchUserDetail.rejected, (state, action) => {
        state.detailStatus = 'failed';
        state.detailError = action.payload ?? 'Failed to load user';
      })
      .addCase(logoutDone, () => usersInitialState)
      .addCase(sessionEnded, () => usersInitialState);
  },
});

export const usersActions = usersSlice.actions;
export const {
  fetchUsersRequest,
  fetchUsersSuccess,
  fetchUsersFailure,
  setSearch,
  setRoleFilter,
  createUserRequest,
  createUserSuccess,
  createUserFailure,
  updateUserRequest,
  updateUserSuccess,
  updateUserFailure,
  deleteUserRequest,
  deleteUserSuccess,
  deleteUserFailure,
  resetMutation,
} = usersSlice.actions;
export default usersSlice.reducer;
