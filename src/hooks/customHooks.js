import { useMemo, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  selectCartItems,
  selectCartCount,
  selectCartTotal,
  selectCartIsOpen,
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  toggleCart,
  closeCart,
  clearCart,
} from "../features/cart/cartSlice";
import { selectFilters, setCategory, setPriceRange, setSearchQuery, setSortBy, resetFilters } from "../features/filters/filterSlice";
import { selectThemeMode, selectIsDark, toggleTheme } from "../features/theme/themeSlice";

/**
 * useCart — encapsulates all cart state + dispatch helpers.
 * Avoids duplication across components.
 */
export const useCart = () => {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const count = useSelector(selectCartCount);
  const total = useSelector(selectCartTotal);
  const isOpen = useSelector(selectCartIsOpen);

  // Stable action dispatchers (memoized with useCallback to prevent re-renders)
  const handleAddToCart = useCallback(
    (product) => dispatch(addToCart(product)),
    [dispatch]
  );
  const handleRemove = useCallback(
    (id) => dispatch(removeFromCart(id)),
    [dispatch]
  );
  const handleIncrease = useCallback(
    (id) => dispatch(increaseQuantity(id)),
    [dispatch]
  );
  const handleDecrease = useCallback(
    (id) => dispatch(decreaseQuantity(id)),
    [dispatch]
  );
  const handleToggleCart = useCallback(() => dispatch(toggleCart()), [dispatch]);
  const handleCloseCart = useCallback(() => dispatch(closeCart()), [dispatch]);
  const handleClearCart = useCallback(() => dispatch(clearCart()), [dispatch]);

  // Check if a product is already in cart
  const isInCart = useCallback(
    (id) => items.some((item) => item.id === id),
    [items]
  );

  return {
    items,
    count,
    total,
    isOpen,
    isInCart,
    addToCart: handleAddToCart,
    removeFromCart: handleRemove,
    increaseQuantity: handleIncrease,
    decreaseQuantity: handleDecrease,
    toggleCart: handleToggleCart,
    closeCart: handleCloseCart,
    clearCart: handleClearCart,
  };
};

/**
 * useFilteredProducts — applies all active filters and sorting to a product list.
 * Uses useMemo so the filtered array is only recomputed when products or filters change.
 */
export const useFilteredProducts = (products) => {
  const { selectedCategory, minPrice, maxPrice, searchQuery, sortBy } =
    useSelector(selectFilters);
  const dispatch = useDispatch();

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Price range filter
    result = result.filter((p) => p.price >= minPrice && p.price <= maxPrice);

    // Search query filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          (p.description && p.description.toLowerCase().includes(query))
      );
    }

    // Sorting
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      default:
        break;
    }

    return result;
  }, [products, selectedCategory, minPrice, maxPrice, searchQuery, sortBy]);

  // Stable filter action dispatchers
  const handleSetCategory = useCallback(
    (cat) => dispatch(setCategory(cat)),
    [dispatch]
  );
  const handleSetPriceRange = useCallback(
    (range) => dispatch(setPriceRange(range)),
    [dispatch]
  );
  const handleSetSearchQuery = useCallback(
    (q) => dispatch(setSearchQuery(q)),
    [dispatch]
  );
  const handleSetSortBy = useCallback(
    (sort) => dispatch(setSortBy(sort)),
    [dispatch]
  );
  const handleResetFilters = useCallback(
    () => dispatch(resetFilters()),
    [dispatch]
  );

  return {
    filteredProducts,
    filters: { selectedCategory, minPrice, maxPrice, searchQuery, sortBy },
    setCategory: handleSetCategory,
    setPriceRange: handleSetPriceRange,
    setSearchQuery: handleSetSearchQuery,
    setSortBy: handleSetSortBy,
    resetFilters: handleResetFilters,
  };
};

/**
 * useTheme — returns current theme mode and toggle dispatcher.
 */
export const useTheme = () => {
  const dispatch = useDispatch();
  const mode = useSelector(selectThemeMode);
  const isDark = useSelector(selectIsDark);

  const handleToggleTheme = useCallback(
    () => dispatch(toggleTheme()),
    [dispatch]
  );

  return { mode, isDark, toggleTheme: handleToggleTheme };
};
