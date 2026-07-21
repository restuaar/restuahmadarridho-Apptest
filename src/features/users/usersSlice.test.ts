import usersReducer, {
  createUserSuccess,
  deleteUserSuccess,
  fetchUsersSuccess,
  fetchUserDetail,
  setRoleFilter,
  setSearch,
  updateUserSuccess,
  usersInitialState,
} from './usersSlice';
import { sessionEnded } from '@/features/auth/authSlice';
import { User } from '@/types';

const userA: User = {
  userId: 'a',
  fullName: 'Alice',
  accountNumber: 'ACC-A',
  emailAddress: 'alice@example.com',
  registrationNumber: 'REG-A',
  role: 'admin',
};
const userB: User = { ...userA, userId: 'b', fullName: 'Bob', emailAddress: 'bob@example.com', role: 'user' };

describe('usersSlice', () => {
  it('stores fetched users and stamps lastSyncedAt', () => {
    const state = usersReducer(
      usersInitialState,
      fetchUsersSuccess({ items: [userA, userB], meta: { page: 1, limit: 20, total: 2 } }),
    );
    expect(state.items).toHaveLength(2);
    expect(state.meta?.total).toBe(2);
    expect(state.lastSyncedAt).not.toBeNull();
  });

  it('updates filters', () => {
    let state = usersReducer(usersInitialState, setSearch('ali'));
    state = usersReducer(state, setRoleFilter('admin'));
    expect(state.filters).toEqual({ search: 'ali', role: 'admin' });
  });

  it('prepends a created user', () => {
    const base = usersReducer(usersInitialState, fetchUsersSuccess({ items: [userA] }));
    const state = usersReducer(base, createUserSuccess(userB));
    expect(state.items[0].userId).toBe('b');
    expect(state.items).toHaveLength(2);
  });

  it('replaces an updated user in place', () => {
    const base = usersReducer(usersInitialState, fetchUsersSuccess({ items: [userA, userB] }));
    const state = usersReducer(base, updateUserSuccess({ ...userB, fullName: 'Bobby' }));
    expect(state.items.find((u) => u.userId === 'b')?.fullName).toBe('Bobby');
  });

  it('removes a deleted user', () => {
    const base = usersReducer(usersInitialState, fetchUsersSuccess({ items: [userA, userB] }));
    const state = usersReducer(base, deleteUserSuccess('a'));
    expect(state.items.map((u) => u.userId)).toEqual(['b']);
  });

  it('sets detail on the thunk fulfilled action', () => {
    const action = { type: fetchUserDetail.fulfilled.type, payload: userA };
    const state = usersReducer(usersInitialState, action);
    expect(state.detail?.userId).toBe('a');
    expect(state.detailStatus).toBe('succeeded');
  });

  it('resets when the session ends', () => {
    const base = usersReducer(usersInitialState, fetchUsersSuccess({ items: [userA] }));
    expect(usersReducer(base, sessionEnded()).items).toHaveLength(0);
  });
});
