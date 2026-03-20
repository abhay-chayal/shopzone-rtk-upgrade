import { createSlice } from "@reduxjs/toolkit";

/**
 * Filter Slice — manages product filtering state globally.
 * Drives the FiltersSidebar and ProductList components.
 */
const filterSlice = createSlice({
  name: "filters",
  initialState: {
    selectedCategory: "All",
    minPrice: 0,
    maxPrice: 2000,
    searchQuery: "",
    sortBy: "default", // 'default' | 'price-asc' | 'price-desc' | 'rating'
  },
  reducers: {
    /** Set the active product category filter */
    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },

    /** Set the min and max price range for filtering */
    setPriceRange: (state, action) => {
      state.minPrice = action.payload.min;
      state.maxPrice = action.payload.max;
    },

    /** Update the search query string */
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },

    /** Update the sort order */
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },

    /** Reset all filters back to their defaults */
    resetFilters: (state) => {
      state.selectedCategory = "All";
      state.minPrice = 0;
      state.maxPrice = 2000;
      state.searchQuery = "";
      state.sortBy = "default";
    },
  },
});

export const {
  setCategory,
  setPriceRange,
  setSearchQuery,
  setSortBy,
  resetFilters,
} = filterSlice.actions;

// Selectors
export const selectFilters = (state) => state.filters;
export const selectCategory = (state) => state.filters.selectedCategory;
export const selectPriceRange = (state) => ({
  min: state.filters.minPrice,
  max: state.filters.maxPrice,
});

export default filterSlice.reducer;
