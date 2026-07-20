import { all, fork } from 'redux-saga/effects';
import { authSaga } from '@/features/auth/authSaga';
import { usersSaga } from '@/features/users/usersSaga';

export function* rootSaga() {
  yield all([fork(authSaga), fork(usersSaga)]);
}
