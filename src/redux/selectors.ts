import { RootState } from './store';

// Селекторы для users
export const selectUsers = (state: RootState) => state.users.users;
export const selectUsersLoading = (state: RootState) => state.users.loading;
export const selectUsersError = (state: RootState) => state.users.error;

// Селекторы для theme
export const selectTheme = (state: RootState) => state.theme.theme;

// Селекторы для auth
export const selectCurrentUser = (state: RootState) => state.auth.currentUser;
export const selectIsAuthenticated = (state: RootState) => state.auth.isAuthenticated;
