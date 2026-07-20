import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Role, Status } from '@/types';

export interface Principal {
  userId?: string;
  role?: Role;
  fullName?: string;
}

export interface AuthState {
  status: Status;
  isAuthenticated: boolean;
  principal: Principal | null;
  error: string | null;
  bootstrapped: boolean;
}

const initialState: AuthState = {
  status: 'idle',
  isAuthenticated: false,
  principal: null,
  error: null,
  bootstrapped: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginRequest: {
      reducer(state) {
        state.status = 'loading';
        state.error = null;
      },
      prepare(payload: { userName: string; password: string }) {
        return { payload };
      },
    },
    logoutRequest(state) {
      state.status = 'loading';
    },
    restoreSession() {},
    loginSuccess(state, action: PayloadAction<Principal>) {
      state.status = 'succeeded';
      state.isAuthenticated = true;
      state.principal = action.payload;
      state.error = null;
      state.bootstrapped = true;
    },
    loginFailure(state, action: PayloadAction<string>) {
      state.status = 'failed';
      state.isAuthenticated = false;
      state.error = action.payload;
    },
    sessionRestored(state, action: PayloadAction<Principal>) {
      state.isAuthenticated = true;
      state.principal = action.payload;
      state.bootstrapped = true;
    },
    sessionEnded(state) {
      state.status = 'idle';
      state.isAuthenticated = false;
      state.principal = null;
      state.bootstrapped = true;
    },
    logoutDone(state) {
      state.status = 'idle';
      state.isAuthenticated = false;
      state.principal = null;
    },
    setPrincipalProfile(state, action: PayloadAction<{ fullName?: string; role?: Role }>) {
      if (state.principal) {
        state.principal = { ...state.principal, ...action.payload };
      }
    },
    clearAuthError(state) {
      state.error = null;
    },
  },
});

export const authActions = authSlice.actions;
export const {
  loginRequest,
  logoutRequest,
  restoreSession,
  loginSuccess,
  loginFailure,
  sessionRestored,
  sessionEnded,
  logoutDone,
  setPrincipalProfile,
  clearAuthError,
} = authSlice.actions;
export { initialState as authInitialState };
export default authSlice.reducer;
