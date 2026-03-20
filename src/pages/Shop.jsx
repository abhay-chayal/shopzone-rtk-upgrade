import { mockProducts } from "../utils/products";
import FiltersSidebar from "../components/FiltersSidebar";
import ProductList from "../components/ProductList";

/**
 * Shop Page — main shopping view.
 * Layout: FiltersSidebar (left) + ProductList grid (right).
 * Mock products are passed down; filtering is handled inside ProductList via Redux.
 */
const Shop = () => {
  return (
    <div className="shop-layout">
      {/* Left: Filters */}
      <FiltersSidebar products={mockProducts} />

      {/* Right: Product grid */}
      <ProductList products={mockProducts} />
    </div>
  );
};

export default Shop;