import { createSlice } from '@reduxjs/toolkit';

// Define initial state
const getInitialTheme = () => {
  if (typeof window !== 'undefined') {
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme === 'dark' || storedTheme === 'light') {
      return storedTheme;
    }
  }
  return 'light';
};
const initialState = {
  theme: getInitialTheme(), // Default theme from localStorage or 'light'
  isLoading: false,
  error: null,
};

// Create the darkLight theme slice
const darkLightSlice = createSlice({
  name: 'darkLight',
  initialState,
  reducers: {
    // Direct actions for theme toggling
    setLightTheme: (state) => {
      state.theme = 'light';
    },
    setDarkTheme: (state) => {
      state.theme = 'dark';
    },
  },
});

// Export actions
export const { setLightTheme, setDarkTheme } = darkLightSlice.actions;

// Export reducer
export default darkLightSlice.reducer;
