import { NavLink } from "react-router-dom";
import { useCart } from "../hooks/customHooks";
import { useTheme } from "../hooks/customHooks";

/**
 * Navbar — sticky top bar with navigation links, cart icon and theme toggle.
 * Reads cart count and theme mode from Redux via custom hooks.
 */
const Navbar = ({ onCartOpen }) => {
  const { count } = useCart();
  const { isDark, toggleTheme } = useTheme();

  return (
    <nav className="navbar">
      {/* Brand */}
      <div className="navbar__brand">
        <span className="navbar__brand-icon">🛒</span>
        <span>ShopZone</span>
      </div>

      {/* Nav Links */}
      <div className="navbar__links">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            "navbar__link" + (isActive ? " active" : "")
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/shop"
          className={({ isActive }) =>
            "navbar__link" + (isActive ? " active" : "")
          }
        >
          Shop
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            "navbar__link" + (isActive ? " active" : "")
          }
        >
          Contact
        </NavLink>
      </div>

      {/* Actions */}
      <div className="navbar__actions">
        {/* Dark/Light Mode Toggle */}
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          aria-label="Toggle theme"
        >
          {isDark ? "☀️" : "🌙"}
        </button>

        {/* Cart Button */}
        <button
          className="cart-btn"
          onClick={onCartOpen}
          aria-label={`Shopping cart — ${count} items`}
        >
          🛍️
          {count > 0 && (
            <span className="cart-badge" key={count}>
              {count > 99 ? "99+" : count}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;