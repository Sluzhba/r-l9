import { configureStore } from '@reduxjs/toolkit';
import usersReducer from './slices/usersSlice.ts';
import themeReducer from './slices/themeSlice.ts';
import authReducer from './slices/authSlice.ts';

export const store = configureStore({
  reducer: {
    users: usersReducer,
    theme: themeReducer,
    auth: authReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
