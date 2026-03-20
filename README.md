# 🛒 ShopZone — Enterprise React SPA with Redux Toolkit

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Redux](https://img.shields.io/badge/Redux_Toolkit-2.x-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-v7-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Custom_Properties-1572B6?style=for-the-badge&logo=css3&logoColor=white)

> A production-ready e-commerce Single Page Application upgraded from a minimal React app to an enterprise-level frontend architecture using **Redux Toolkit**, advanced filtering, dark/light theming, and performance optimization.

---

## 📸 Preview

| Home Page | Shop (Dark Mode) | Cart Drawer |
|---|---|---|
| Hero section with CTA | Sidebar filters + product grid | Slide-in drawer with totals |


live at:  https://shopzone-rtk-upgrade.vercel.app/shop
---

## ✨ Features

### 🛒 Level 1 — Global Cart Management (Redux)
- **Redux Toolkit** store with `cartSlice`
- `addToCart` — adds item or increments quantity if already present
- `removeFromCart` — removes item entirely
- `increaseQuantity` / `decreaseQuantity` — per-item quantity control
- `clearCart` — empties the entire cart
- Slide-in **Cart Drawer** with:
  - Item thumbnails, quantity controls, subtotals
  - Free shipping on orders over $100
  - Grand total calculation
  - Checkout button
- Animated **cart badge** on Navbar updating in real-time
- **No Context API** — all state via `useSelector` / `useDispatch`

### 🔍 Level 2 — Advanced Filtering System (Redux)
- `filterSlice` driving all filter state globally
- **Category filter** — All, Electronics, Clothing, Groceries, Beauty, Sports, Furniture
- **Price range** — dual min/max sliders with live display
- **Search** — real-time title/description keyword search
- **Sort** — Default, Price Low→High, Price High→Low, Best Rated
- **Reset Filters** — one-click restore to defaults
- **Empty state** shown when no products match
- UI updates **instantly** with zero full re-renders

### 🌙 Level 3 — Theme & Performance Optimization
- **Dark / Light mode toggle** in Navbar (🌙 / ☀️)
- Theme persisted in `localStorage` — survives page refresh
- CSS custom properties (`--bg-primary`, `--text-primary`, etc.) driven by `data-theme` attribute
- `useMemo` for filtered product computation (only recalculates when deps change)
- `useCallback` on all event handlers to prevent unnecessary re-renders
- Lazy image loading (`loading="lazy"`) on all product cards
- Custom hooks abstracting all Redux logic from UI components

---

## 🧱 Tech Stack

| Layer | Technology |
|---|---|
| UI Framework | React 19 — Functional Components + Hooks |
| State Management | Redux Toolkit 2.x + React-Redux |
| Routing | React Router DOM v7 |
| Styling | Vanilla CSS with CSS Custom Properties |
| Product Data | 30 mock products + DummyJSON REST API |
| Typography | Google Fonts — Inter |

---

## 📁 Folder Structure

```
src/
├── app/
│    └── store.js                 # Redux store (combines all slices)
│
├── features/
│    ├── cart/
│    │    └── cartSlice.js         # Cart state + actions + selectors
│    ├── filters/
│    │    └── filterSlice.js       # Filter/sort/search state + actions
│    └── theme/
│         └── themeSlice.js       # Dark/Light theme + localStorage sync
│
├── components/
│    ├── Navbar.jsx                # Sticky nav, theme toggle, cart badge
│    ├── ProductCard.jsx           # Product tile, Add to Cart, rating stars
│    ├── ProductList.jsx           # useMemo-filtered product grid
│    ├── FiltersSidebar.jsx        # Category, price, search, sort, reset
│    └── Cart.jsx                 # Slide-in drawer with quantity controls
│
├── pages/
│    ├── Home.jsx                 # Hero landing page + feature cards
│    ├── Shop.jsx                 # Sidebar + ProductList layout
│    ├── ProductDetails.jsx       # Single product, fetched from API
│    └── Contact.jsx              # Contact info
│
├── hooks/
│    └── customHooks.js           # useCart, useFilteredProducts, useTheme
│
├── utils/
│    └── products.js              # 30 mock products across 6 categories
│
└── index.css                     # Design system — CSS tokens, animations
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation & Run

```bash
# 1. Clone the repository
git clone https://github.com/abhay-chayal/shopzone-rtk-upgrade.git
cd shopzone-rtk-upgrade

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
```

---

## 🏗️ Architecture Highlights

### Redux Store Structure
```
store
├── cart    → items[], isOpen
├── filters → selectedCategory, minPrice, maxPrice, searchQuery, sortBy
└── theme   → mode ('light' | 'dark')
```

### Custom Hooks Pattern
All Redux interaction is abstracted into custom hooks — UI components never import slice actions directly:

```js
// useCart — encapsulates cart dispatch helpers
const { items, count, total, addToCart, removeFromCart } = useCart();

// useFilteredProducts — returns useMemo-computed list + filter dispatchers
const { filteredProducts, setCategory, setPriceRange } = useFilteredProducts(products);

// useTheme — returns mode + toggle
const { isDark, toggleTheme } = useTheme();
```

### Theme System
The `data-theme` attribute on the root `<div>` drives all CSS custom property overrides:

```css
:root               { --bg-primary: #f8f9fc; --text-primary: #0f172a; }
[data-theme="dark"] { --bg-primary: #0b0f1a; --text-primary: #f1f5f9; }
```

Switching theme requires **zero component re-renders** beyond the root element.

---

## 🧠 Key Engineering Decisions

| Decision | Reason |
|---|---|
| Redux Toolkit over Context API | Scales cleanly across components, no prop drilling, DevTools support |
| `useMemo` in `useFilteredProducts` | Filtered array recomputed only when products or any filter dep changes |
| `useCallback` on all handlers | Prevents child re-renders when parent state updates |
| CSS Custom Properties for theming | No Tailwind dependency, instant switching via single attribute |
| Mock product data in `utils/products.js` | Enables instant client-side filtering without API latency |
| Custom hooks layer | Keeps UI components clean; Redux logic fully decoupled from JSX |

---

## 📄 License

MIT © [Abhay Chayal](https://github.com/abhay-chayal)
