import { createSlice } from "@reduxjs/toolkit";

/**
 * Cart Slice — manages all shopping cart state globally.
 * Items are stored as: { id, title, price, thumbnail, quantity }
 */
const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [], // Array of cart items
    isOpen: false, // Controls Cart drawer visibility
  },
  reducers: {
    /** Add a product to the cart. If it already exists, increment quantity. */
    addToCart: (state, action) => {
      const existing = state.items.find((item) => item.id === action.payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
    },

    /** Remove a product entirely from the cart by id */
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    /** Increase quantity of a specific cart item by 1 */
    increaseQuantity: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload);
      if (item) item.quantity += 1;
    },

    /** Decrease quantity — removes item if quantity drops to 0 */
    decreaseQuantity: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload);
      if (item) {
        if (item.quantity === 1) {
          state.items = state.items.filter((i) => i.id !== action.payload);
        } else {
          item.quantity -= 1;
        }
      }
    },

    /** Toggle the cart drawer open/closed */
    toggleCart: (state) => {
      state.isOpen = !state.isOpen;
    },

    /** Force close the cart drawer */
    closeCart: (state) => {
      state.isOpen = false;
    },

    /** Clear all items from cart */
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  toggleCart,
  closeCart,
  clearCart,
} = cartSlice.actions;

// Selectors
export const selectCartItems = (state) => state.cart.items;
export const selectCartIsOpen = (state) => state.cart.isOpen;
export const selectCartCount = (state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);
export const selectCartTotal = (state) =>
  state.cart.items.reduce((total, item) => total + item.price * item.quantity, 0);

export default cartSlice.reducer;
