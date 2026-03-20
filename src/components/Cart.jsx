import { useCart } from "../hooks/customHooks";

/**
 * Cart — slide-in drawer that shows all cart items.
 * Reads cart state from Redux and dispatches actions via useCart hook.
 * Opened/closed by toggling the Navbar cart button.
 */
const Cart = () => {
  const {
    items,
    total,
    isOpen,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    closeCart,
  } = useCart();

  if (!isOpen) return null;

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const shipping = total > 100 ? 0 : 9.99;
  const grandTotal = total + shipping;

  return (
    <>
      {/* Backdrop overlay — closes drawer on click */}
      <div
        className="cart-overlay"
        onClick={closeCart}
        role="presentation"
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Cart"
      >
        {/* Header */}
        <div className="cart-drawer__header">
          <div>
            <span className="cart-drawer__title">🛍️ Your Cart</span>
            <span className="cart-drawer__count">({itemCount} items)</span>
          </div>
          <button
            className="cart-close-btn"
            onClick={closeCart}
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        {/* Body — item list */}
        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty__icon">🛒</div>
              <p className="cart-empty__text">
                Your cart is empty.
                <br />
                Add some products to get started!
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div className="cart-item" key={item.id}>
                {/* Thumbnail */}
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="cart-item__img"
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/60?text=?";
                  }}
                />

                {/* Info */}
                <div className="cart-item__info">
                  <p className="cart-item__title">{item.title}</p>
                  <p className="cart-item__price">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>

                  {/* Quantity controls */}
                  <div className="cart-item__controls">
                    <button
                      className="qty-btn"
                      onClick={() => decreaseQuantity(item.id)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => increaseQuantity(item.id)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>

                    {/* Remove */}
                    <button
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Remove ${item.title} from cart`}
                    >
                      🗑
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer — totals + checkout */}
        {items.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-subtotal">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="cart-subtotal">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free 🎉" : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="cart-total">
              <span>Total</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>

            <button className="checkout-btn">
              Checkout →
            </button>

            <button className="clear-cart-btn" onClick={clearCart}>
              Clear cart
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
