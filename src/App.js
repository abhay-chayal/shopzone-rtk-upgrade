import { useSelector } from "react-redux";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useCallback } from "react";
import { useDispatch } from "react-redux";

import Navbar from "./components/Navbar";
import Cart from "./components/Cart";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Contact from "./pages/Contact";
import { toggleCart } from "./features/cart/cartSlice";
import { selectThemeMode } from "./features/theme/themeSlice";

/**
 * App — root component.
 * Applies theme via data-theme attribute (drives CSS custom properties).
 * Renders Navbar + Cart drawer globally, with page routes inside.
 */
function App() {
  const dispatch = useDispatch();
  const themeMode = useSelector(selectThemeMode);

  // Stable handler for opening cart from Navbar
  const handleCartOpen = useCallback(() => dispatch(toggleCart()), [dispatch]);

  return (
    // data-theme drives all CSS variable overrides for dark/light mode
    <div data-theme={themeMode}>
      <BrowserRouter>
        <Navbar onCartOpen={handleCartOpen} />
        <Cart />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;