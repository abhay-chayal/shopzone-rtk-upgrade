import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cart/cartSlice";
import filterReducer from "../features/filters/filterSlice";
import themeReducer from "../features/theme/themeSlice";

/**
 * Root Redux store — combines cart, filters, and theme slices.
 * Provides global state management for the entire ShopZone SPA.
 */
const store = configureStore({
  reducer: {
    cart: cartReducer,
    filters: filterReducer,
    theme: themeReducer,
  },
});

export default store;
