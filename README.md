# Veloura Threads

Veloura Threads is a modern full-stack eCommerce app for premium minimalist apparel.

## Tech Stack
- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express
- Database: MongoDB (Atlas/local)
- Auth: JWT + bcrypt

## Features
- Landing, Shop, Product Details, Cart, Checkout, Login/Register, Dashboard pages
- Product filtering (category, price, size) and search
- Wishlist + dark/light mode
- JWT auth + protected routes
- REST APIs for auth, products, cart, and orders
- Admin-only product management endpoints
- Reviews and product rating updates

## Folder Structure
- `client/` React frontend
- `server/` Express API

## Run Locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create server env:
   ```bash
   cp server/.env.example server/.env
   ```
3. Start both apps:
   ```bash
   npm run dev
   ```

## Deployment
- Frontend: Vercel (set `VITE_API_URL`)
- Backend: Render or Railway
- Database: MongoDB Atlas
