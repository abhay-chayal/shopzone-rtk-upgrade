import { createSlice } from "@reduxjs/toolkit";

/** Read persisted theme from localStorage (defaults to 'light') */
const getInitialTheme = () => {
  try {
    return localStorage.getItem("shopzone-theme") || "light";
  } catch {
    return "light";
  }
};

/**
 * Theme Slice — manages light/dark mode globally.
 * Theme is persisted in localStorage so it survives page refreshes.
 */
const themeSlice = createSlice({
  name: "theme",
  initialState: {
    mode: getInitialTheme(), // 'light' | 'dark'
  },
  reducers: {
    /** Toggle between light and dark mode, persists to localStorage */
    toggleTheme: (state) => {
      state.mode = state.mode === "light" ? "dark" : "light";
      try {
        localStorage.setItem("shopzone-theme", state.mode);
      } catch {
        // localStorage may not be available in some environments
      }
    },

    /** Explicitly set the theme mode */
    setTheme: (state, action) => {
      state.mode = action.payload;
      try {
        localStorage.setItem("shopzone-theme", action.payload);
      } catch {}
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;

// Selectors
export const selectThemeMode = (state) => state.theme.mode;
export const selectIsDark = (state) => state.theme.mode === "dark";

export default themeSlice.reducer;
