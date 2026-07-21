import authReducer, {
  authInitialState,
  loginFailure,
  loginRequest,
  loginSuccess,
  logoutDone,
  sessionEnded,
} from './authSlice';

describe('authSlice', () => {
  it('starts unauthenticated and not bootstrapped', () => {
    expect(authInitialState.isAuthenticated).toBe(false);
    expect(authInitialState.bootstrapped).toBe(false);
  });

  it('marks loading on loginRequest', () => {
    const state = authReducer(authInitialState, loginRequest({ userName: 'a', password: 'b' }));
    expect(state.status).toBe('loading');
    expect(state.error).toBeNull();
  });

  it('authenticates on loginSuccess', () => {
    const state = authReducer(authInitialState, loginSuccess({ userId: 'u1', role: 'admin' }));
    expect(state.isAuthenticated).toBe(true);
    expect(state.principal).toEqual({ userId: 'u1', role: 'admin' });
    expect(state.bootstrapped).toBe(true);
  });

  it('records the error on loginFailure', () => {
    const state = authReducer(authInitialState, loginFailure('Invalid credentials'));
    expect(state.status).toBe('failed');
    expect(state.error).toBe('Invalid credentials');
    expect(state.isAuthenticated).toBe(false);
  });

  it('clears session on logout and sessionEnded', () => {
    const authed = authReducer(authInitialState, loginSuccess({ userId: 'u1', role: 'user' }));
    expect(authReducer(authed, logoutDone()).isAuthenticated).toBe(false);
    expect(authReducer(authed, sessionEnded()).principal).toBeNull();
  });
});
