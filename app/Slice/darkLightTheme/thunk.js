import { createAsyncThunk } from '@reduxjs/toolkit'
import { setLightTheme, setDarkTheme } from './reducer';

// Thunk action to toggle between light and dark themes
export const toggleTheme = createAsyncThunk(
  'darkLight/toggleTheme',
  async (_, { getState, dispatch }) => {
    try {
      // Get current theme from state
      const currentTheme = getState().darkLight.theme;

      // Toggle the theme
      const newTheme = currentTheme === 'light' ? dispatch(setDarkTheme()) : dispatch(setLightTheme());

      return newTheme;
    } catch (error) {
      throw new Error('Failed to toggle theme');
    }
  }
);

// Export toggleThemeAsync as an alias for toggleTheme to match Header.jsx imports
export const toggleThemeAsync = toggleTheme;
