import { call, put, takeLatest } from 'redux-saga/effects';
import type { SagaIterator } from 'redux-saga';
import * as authApi from '@/api/authApi';
import * as usersApi from '@/api/usersApi';
import { clearAccessToken, loadAccessToken } from '@/api/tokenStorage';
import { getApiErrorMessage } from '@/api/client';
import { decodeJwt } from '@/utils/jwt';
import { User } from '@/types';
import {
  loginFailure,
  loginRequest,
  loginSuccess,
  logoutDone,
  logoutRequest,
  Principal,
  restoreSession,
  sessionEnded,
  sessionRestored,
  setPrincipalProfile,
} from './authSlice';

function principalFromToken(token: string): Principal {
  const payload = decodeJwt(token);
  return { userId: payload?.userId, role: payload?.role };
}

function* loadProfile(userId?: string): SagaIterator {
  if (!userId) return;
  try {
    const user: User = yield call(usersApi.fetchUserById, userId);
    yield put(setPrincipalProfile({ fullName: user.fullName, role: user.role }));
  } catch {}
}

function* handleLogin(action: ReturnType<typeof loginRequest>): SagaIterator {
  try {
    const token: string = yield call(
      authApi.login,
      action.payload.userName,
      action.payload.password,
    );
    const principal = principalFromToken(token);
    yield put(loginSuccess(principal));
    yield call(loadProfile, principal.userId);
  } catch (error) {
    yield put(loginFailure(getApiErrorMessage(error, 'Invalid username or password')));
  }
}

function* handleLogout() {
  try {
    yield call(authApi.logout);
  } catch {
    yield call(clearAccessToken);
  } finally {
    yield put(logoutDone());
  }
}

function* handleRestore(): SagaIterator {
  const token: string | null = yield call(loadAccessToken);
  if (!token) {
    yield put(sessionEnded());
    return;
  }
  try {
    const fresh: string = yield call(authApi.refresh);
    const principal = principalFromToken(fresh);
    yield put(sessionRestored(principal));
    yield call(loadProfile, principal.userId);
  } catch {
    const payload = decodeJwt(token);
    if (payload?.exp && payload.exp * 1000 > Date.now()) {
      yield put(sessionRestored({ userId: payload.userId, role: payload.role }));
      yield call(loadProfile, payload.userId);
    } else {
      yield call(clearAccessToken);
      yield put(sessionEnded());
    }
  }
}

export function* authSaga() {
  yield takeLatest(loginRequest.type, handleLogin);
  yield takeLatest(logoutRequest.type, handleLogout);
  yield takeLatest(restoreSession.type, handleRestore);
}
