import { CATEGORIES } from "../utils/products";
import { useFilteredProducts } from "../hooks/customHooks";

/**
 * FiltersSidebar — allows users to filter products by:
 *   - Search query
 *   - Category (All / specific categories)
 *   - Price range (min/max sliders)
 *   - Sort order
 * All state lives in Redux (filterSlice) — no local state needed.
 */
const FiltersSidebar = ({ products }) => {
  const {
    filters,
    setCategory,
    setPriceRange,
    setSearchQuery,
    setSortBy,
    resetFilters,
  } = useFilteredProducts(products);

  const { selectedCategory, minPrice, maxPrice, searchQuery, sortBy } = filters;

  // Compute max possible price from products for slider ceiling
  const maxPossible = products.length
    ? Math.max(...products.map((p) => p.price))
    : 2000;

  return (
    <aside className="filters-sidebar">
      <p className="filters-sidebar__title">Filters</p>

      {/* Search */}
      <div className="filter-section">
        <p className="filter-section__label">Search</p>
        <input
          type="text"
          className="search-input"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Search products"
        />
      </div>

      {/* Category */}
      <div className="filter-section">
        <p className="filter-section__label">Category</p>
        <div className="category-list">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`category-btn${selectedCategory === cat ? " active" : ""}`}
              onClick={() => setCategory(cat)}
              aria-pressed={selectedCategory === cat}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="filter-section">
        <p className="filter-section__label">Price Range</p>
        <div className="price-display">
          <span>Min: <strong>${minPrice}</strong></span>
          <span>Max: <strong>${maxPrice}</strong></span>
        </div>

        {/* Min slider */}
        <input
          type="range"
          className="range-input"
          min={0}
          max={maxPossible}
          value={minPrice}
          onChange={(e) => {
            const val = Number(e.target.value);
            if (val <= maxPrice) setPriceRange({ min: val, max: maxPrice });
          }}
          aria-label="Minimum price"
        />

        {/* Max slider */}
        <input
          type="range"
          className="range-input"
          min={0}
          max={maxPossible}
          value={maxPrice}
          onChange={(e) => {
            const val = Number(e.target.value);
            if (val >= minPrice) setPriceRange({ min: minPrice, max: val });
          }}
          aria-label="Maximum price"
        />
      </div>

      {/* Sort */}
      <div className="filter-section">
        <p className="filter-section__label">Sort By</p>
        <select
          className="sort-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort products"
        >
          <option value="default">Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Best Rated</option>
        </select>
      </div>

      {/* Reset */}
      <button className="reset-btn" onClick={resetFilters}>
        ↺ Reset Filters
      </button>
    </aside>
  );
};

export default FiltersSidebar;
