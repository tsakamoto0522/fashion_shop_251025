# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Fashion Shop is a vanilla JavaScript e-commerce website with no build process. It's a static site designed for GitHub Pages deployment.

## Running the Project

Open `index.html` directly in a browser. No build step, bundler, or local server required.

## Architecture

### State Management
- **Cart data** is stored in `localStorage` with key `'cart'`
- Cart structure: `{ productId: quantity }` (e.g., `{ "1": 2, "3": 1 }`)
- Product data is **duplicated** in both `script.js` and `cart.js` as a JavaScript object

### Page Structure
- **index.html**: Main product listing page
- **cart.html**: Shopping cart page with quantity controls
- **about.html**: About/contact page
- Each page has its own JavaScript file (`script.js`, `cart.js`)
- `about.html` includes `script.js` for cart icon functionality

### Product Data
Product IDs (1-6) are set via `data-id` attributes on `.product-card` elements. The product object maps IDs to:
```javascript
{
  name: string,
  price: number,
  image: string  // path relative to root
}
```

### Styling
- **styles.css**: Global styles (navbar, footer, base styles)
- **cart-styles.css**: Cart page-specific styles
- CSS variables defined in `:root` for theming

### Key Implementation Details
- Cart count badge updates via `updateCartCount()` function
- Cart icon click navigates to `cart.html`
- Product images are stored in `Products/` directory
- No backend - all data is client-side only

## Important Constraints

When modifying product data, update the `products` object in **both** `script.js` and `cart.js` to keep them in sync.
