import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchProductById } from "../services/productService";
import { useCart } from "../hooks/customHooks";

/**
 * ProductDetails — fetches a single product from real API (dummyjson).
 * Allows adding directly to cart via Redux (dispatched through useCart hook).
 */
const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart, isInCart } = useCart();

  useEffect(() => {
    setLoading(true);
    fetchProductById(id)
      .then(setProduct)
      .finally(() => setLoading(false));
  }, [id]);

  // Stable handler using useCallback
  const handleAddToCart = useCallback(() => {
    if (!product) return;
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
    });
  }, [addToCart, product]);

  const handleBack = useCallback(() => navigate(-1), [navigate]);

  if (loading) {
    return (
      <div className="loading-state">
        <div className="loading-spinner" />
        Loading product...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="loading-state">
        <p>Product not found.</p>
        <button onClick={handleBack} className="btn-secondary" style={{ marginTop: "16px" }}>
          ← Go Back
        </button>
      </div>
    );
  }

  const inCart = isInCart(product.id);

  // Star rating helper
  const renderStars = (rating = 0) =>
    "★".repeat(Math.floor(rating)) + "☆".repeat(5 - Math.floor(rating));

  return (
    <div className="product-details">
      {/* Image */}
      <div className="product-details__img-wrap">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-details__img"
        />
      </div>

      {/* Info */}
      <div className="product-details__info">
        {product.category && (
          <p className="product-details__category">{product.category}</p>
        )}

        <h1 className="product-details__title">{product.title}</h1>

        {product.rating && (
          <div className="product-details__rating">
            <span style={{ color: "#f59e0b" }}>
              {renderStars(product.rating)}
            </span>
            <span>{product.rating.toFixed(1)} / 5</span>
          </div>
        )}

        <p className="product-details__desc">{product.description}</p>

        <p className="product-details__price">${product.price}</p>

        <div className="product-details__actions">
          <button
            className={`product-details__add-btn${inCart ? " in-cart" : ""}`}
            onClick={handleAddToCart}
          >
            {inCart ? "✓ Added to Cart" : "+ Add to Cart"}
          </button>
          <button className="product-details__back-btn" onClick={handleBack}>
            ← Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
