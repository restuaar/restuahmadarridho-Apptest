import { call, put, select, takeLatest } from 'redux-saga/effects';
import type { SagaIterator } from 'redux-saga';
import * as usersApi from '@/api/usersApi';
import * as accountsApi from '@/api/accountsApi';
import { getApiErrorMessage } from '@/api/client';
import { DEFAULT_PAGE_LIMIT } from '@/config/env';
import { PaginationMeta, User, UserQuery } from '@/types';
import type { RootState } from '@/store';
import {
  createUserFailure,
  createUserRequest,
  createUserSuccess,
  deleteUserFailure,
  deleteUserRequest,
  deleteUserSuccess,
  fetchUsersFailure,
  fetchUsersRequest,
  fetchUsersSuccess,
  updateUserFailure,
  updateUserRequest,
  updateUserSuccess,
} from './usersSlice';

const selectFilters = (s: RootState) => s.users.filters;

function* handleFetchUsers(): SagaIterator {
  try {
    const filters: RootState['users']['filters'] = yield select(selectFilters);
    const query: UserQuery = {
      limit: DEFAULT_PAGE_LIMIT,
      sort: 'fullName',
      order: 'asc',
    };
    if (filters.search.trim()) query.fullName = filters.search.trim();
    if (filters.role !== 'all') query.role = filters.role;

    const result: { data: User[]; meta?: PaginationMeta } = yield call(
      usersApi.fetchUsers,
      query,
    );
    yield put(fetchUsersSuccess({ items: result.data, meta: result.meta }));
  } catch (error) {
    yield put(fetchUsersFailure(getApiErrorMessage(error, 'Failed to load users')));
  }
}

function* rollbackUser(userId: string): SagaIterator {
  try {
    yield call(usersApi.deleteUser, userId);
  } catch {}
}

function* handleCreateUser(action: ReturnType<typeof createUserRequest>): SagaIterator {
  const { user, credentials } = action.payload;
  try {
    const created: User = yield call(usersApi.createUser, user);
    try {
      yield call(accountsApi.createAccount, {
        userName: credentials.userName,
        password: credentials.password,
        userId: created.userId,
      });
    } catch (accountError) {
      yield call(rollbackUser, created.userId);
      throw accountError;
    }
    yield put(createUserSuccess(created));
  } catch (error) {
    yield put(createUserFailure(getApiErrorMessage(error, 'Failed to create user')));
  }
}

function* handleUpdateUser(action: ReturnType<typeof updateUserRequest>) {
  try {
    const updated: User = yield call(
      usersApi.updateUser,
      action.payload.userId,
      action.payload.input,
    );
    yield put(updateUserSuccess(updated));
  } catch (error) {
    yield put(updateUserFailure(getApiErrorMessage(error, 'Failed to update user')));
  }
}

function* handleDeleteUser(action: ReturnType<typeof deleteUserRequest>) {
  try {
    yield call(usersApi.deleteUser, action.payload);
    yield put(deleteUserSuccess(action.payload));
  } catch (error) {
    yield put(deleteUserFailure(getApiErrorMessage(error, 'Failed to delete user')));
  }
}

export function* usersSaga() {
  yield takeLatest(fetchUsersRequest.type, handleFetchUsers);
  yield takeLatest(createUserRequest.type, handleCreateUser);
  yield takeLatest(updateUserRequest.type, handleUpdateUser);
  yield takeLatest(deleteUserRequest.type, handleDeleteUser);
}
