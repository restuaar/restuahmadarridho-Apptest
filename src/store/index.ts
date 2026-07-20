import AsyncStorage from '@react-native-async-storage/async-storage';
import { configureStore } from '@reduxjs/toolkit';
import {
  createTransform,
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from 'redux-persist';
import createSagaMiddleware from 'redux-saga';
import { usersInitialState, UsersState } from '@/features/users/usersSlice';
import { AppReducerState, rootReducer } from './rootReducer';
import { rootSaga } from './rootSaga';

const usersTransform = createTransform<UsersState, Partial<UsersState>>(
  (inbound) => ({
    items: inbound.items,
    meta: inbound.meta,
    filters: inbound.filters,
    lastSyncedAt: inbound.lastSyncedAt,
  }),
  (outbound) => ({
    ...usersInitialState,
    ...outbound,
    listStatus: 'idle',
    detailStatus: 'idle',
    mutation: { status: 'idle', error: null },
  }),
  { whitelist: ['users'] },
);

const persistedReducer = persistReducer<AppReducerState>(
  {
    key: 'root',
    version: 1,
    storage: AsyncStorage,
    whitelist: ['users'],
    transforms: [usersTransform],
  },
  rootReducer,
);

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(sagaMiddleware),
});

sagaMiddleware.run(rootSaga);

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
