import { useFilteredProducts } from "../hooks/customHooks";
import ProductCard from "./ProductCard";

/**
 * ProductList — renders the filtered product grid.
 * Reads products from Redux filterSlice via useFilteredProducts (useMemo inside).
 * Accepts the full products array as prop so the parent controls the data source.
 */
const ProductList = ({ products }) => {
  const { filteredProducts, filters } = useFilteredProducts(products);

  return (
    <div className="product-list-container">
      {/* Header */}
      <div className="product-list__header">
        <h2 className="product-list__title">
          {filters.selectedCategory === "All"
            ? "All Products"
            : filters.selectedCategory}
        </h2>
        <span className="product-list__count">
          {filteredProducts.length} item{filteredProducts.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Grid */}
      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className="empty-state">
            <div className="empty-state__icon">🔍</div>
            <h3 className="empty-state__title">No products found</h3>
            <p className="empty-state__desc">
              Try adjusting your filters or reset to see all products.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductList;
