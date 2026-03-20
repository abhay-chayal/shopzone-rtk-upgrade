import { Link } from "react-router-dom";
import { useCart } from "../hooks/customHooks";
import { useCallback } from "react";

/**
 * ProductCard — displays a single product in the grid.
 * Dispatches addToCart via the useCart hook.
 * Shows "In Cart" state when product is already added.
 */
const ProductCard = ({ product }) => {
  const { addToCart, isInCart } = useCart();
  const inCart = isInCart(product.id);

  // useCallback prevents re-render of this handler unless product.id changes
  const handleAddToCart = useCallback(() => {
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
    });
  }, [addToCart, product.id, product.title, product.price, product.thumbnail]);

  // Star rating display helper
  const renderStars = (rating = 0) => {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(5 - full - half);
  };

  return (
    <div className="product-card">
      {/* "In Cart" badge */}
      {inCart && <span className="product-card__badge">In Cart ✓</span>}

      {/* Product Image */}
      <div className="product-card__img-wrap">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-card__img"
          loading="lazy"
          onError={(e) => {
            e.target.src =
              "https://via.placeholder.com/150?text=No+Image";
          }}
        />
      </div>

      {/* Body */}
      <div className="product-card__body">
        {product.category && (
          <span className="product-card__category">{product.category}</span>
        )}
        <h3 className="product-card__title">{product.title}</h3>

        {/* Rating */}
        {product.rating && (
          <div className="product-card__rating">
            <span className="product-card__stars">
              {renderStars(product.rating)}
            </span>
            <span>{product.rating.toFixed(1)}</span>
          </div>
        )}
      </div>

      {/* Footer — Price + Actions */}
      <div className="product-card__footer">
        <span className="product-card__price">${product.price}</span>
        <div className="product-card__actions">
          <Link to={`/product/${product.id}`} className="btn-view">
            View
          </Link>
          <button
            className={`btn-add-to-cart${inCart ? " in-cart" : ""}`}
            onClick={handleAddToCart}
            aria-label={inCart ? "Already in cart" : "Add to cart"}
          >
            {inCart ? "✓ Added" : "+ Cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;