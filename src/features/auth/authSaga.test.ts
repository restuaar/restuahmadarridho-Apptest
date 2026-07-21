import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import authReducer, { loginRequest } from './authSlice';
import { authSaga } from './authSaga';
import * as authApi from '@/api/authApi';

jest.mock('@/api/authApi');

const mockedApi = authApi as jest.Mocked<typeof authApi>;
const flush = () => new Promise((resolve) => setTimeout(resolve, 20));

function makeStore() {
  const sagaMiddleware = createSagaMiddleware();
  const store = configureStore({
    reducer: { auth: authReducer },
    middleware: (getDefault) => getDefault().concat(sagaMiddleware),
  });
  sagaMiddleware.run(authSaga);
  return store;
}

describe('authSaga', () => {
  afterEach(() => jest.clearAllMocks());

  it('authenticates the user when the API resolves', async () => {
    mockedApi.login.mockResolvedValue('header.payload.signature');
    const store = makeStore();

    store.dispatch(loginRequest({ userName: 'admin', password: 'admin123' }));
    await flush();

    expect(mockedApi.login).toHaveBeenCalledWith('admin', 'admin123');
    expect(store.getState().auth.isAuthenticated).toBe(true);
    expect(store.getState().auth.status).toBe('succeeded');
  });

  it('surfaces a friendly error when the API rejects', async () => {
    mockedApi.login.mockRejectedValue({
      response: { data: { error: { message: 'Invalid username or password' } } },
    });
    const store = makeStore();

    store.dispatch(loginRequest({ userName: 'admin', password: 'wrong' }));
    await flush();

    const state = store.getState().auth;
    expect(state.isAuthenticated).toBe(false);
    expect(state.status).toBe('failed');
    expect(state.error).toBe('Invalid username or password');
  });
});
