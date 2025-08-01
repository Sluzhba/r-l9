import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Theme {
  mode: 'light' | 'dark';
  primaryColor: string;
  secondaryColor: string;
}

interface ThemeState {
  theme: Theme;
}

const initialState: ThemeState = {
  theme: {
    mode: 'light',
    primaryColor: '#2563eb',
    secondaryColor: '#64748b'
  }
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme.mode = state.theme.mode === 'light' ? 'dark' : 'light';
    },
    updateThemeColors: (state, action: PayloadAction<{ primary: string; secondary: string }>) => {
      state.theme.primaryColor = action.payload.primary;
      state.theme.secondaryColor = action.payload.secondary;
    },
    setTheme: (state, action: PayloadAction<Theme>) => {
      state.theme = action.payload;
    }
  }
});

export const { toggleTheme, updateThemeColors, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
