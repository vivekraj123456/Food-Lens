
## FoodLens Explorer

FoodLens Explorer is a small React + Vite application for discovering food products, searching by name or barcode, and analyzing nutritional information. It integrates a barcode scanner (camera) and queries product data from an external API.

## Project summary

- **Name:** FoodLens Explorer
- **Description:** A food product discovery tool using OpenFoodFacts-style API access, with barcode scanning and nutrient breakdown visualization.
- **Permissions:** Camera access is requested for barcode scanning.

## Features

- Search products by name
- Scan product barcodes using device camera
- View product nutritional data and a nutrient bar visualization
- Simple cart flow and quick view modal for product details

## Tech stack

- Framework: React 19
- Bundler / dev server: Vite
- Language: TypeScript
- Router: react-router-dom
- Barcode scanning: html5-qrcode

Key project scripts (defined in `package.json`):

- `npm run dev` — start development server (Vite)
- `npm run build` — build for production
- `npm run preview` — preview production build

## Prerequisites

- Node.js (LTS recommended)
- A browser with camera permission support for barcode scanning

## Quickstart

1. Install dependencies:

```bash
npm install
```

2. Set environment variables in `.env.local` (e.g., `GEMINI_API_KEY`). 

3. Start the dev server:

```bash
npm run dev
```

4. Open the URL shown by Vite (usually `http://localhost:5173`) and grant camera permission when prompted to use the barcode scanner.

## Project structure

Top-level files and folders present in the repository:

- `index.html`, `index.tsx`, `App.tsx` — application entry
- `vite.config.ts`, `tsconfig.json` — build and TypeScript config
- `package.json` — scripts and dependencies
- `metadata.json` — project metadata and requested permissions
- `components/` — UI components (BarcodeScanner, ProductCard, NutrientBar, CartDrawer, etc.)
- `context/CartContext.tsx` — cart state management
- `pages/` — page-level components (`HomePage`, `ProductDetailPage`)
- `services/api.ts` — API client and product data fetching

Files of note:

- `components/BarcodeScanner.tsx` — wraps `html5-qrcode` and handles scanning lifecycle and camera permissions.
- `services/api.ts` — central place to adapt API endpoints (OpenFoodFacts or other APIs).

## Barcode scanning & permissions

The app uses `html5-qrcode` to capture and decode barcodes. When using the scanner:

- The browser will request camera permission; grant it to scan barcodes.
- If running on a mobile device, use the device browser for camera access.

## Environment variables

List environment variables the project might use (create `.env.local` in project root):

- `GEMINI_API_KEY` — Replace or remove depending on your API choices.
- `VITE_API_BASE_URL` — optional base URL for product API (recommended to avoid hardcoding endpoints).

Environment variables for Vite must be prefixed with `VITE_` to be exposed to the client.

## Development notes

- To change API behavior, update `services/api.ts` and the components that call it.
- UI components are small and focused; prefer composition (e.g., `NutrientBar` used inside `ProductCard`).
- Cart state is handled via `context/CartContext.tsx`; use `useCart()` hook to access and modify cart.

## Testing & format

There are no test scripts defined in `package.json`. To add testing, consider Jest/Testing Library for React and add `test` and `test:watch` scripts.

Add a formatter (Prettier / ESLint) if you want consistent style and commit hooks.
