# Aghanya Shri Gau Utpad Kendra — MERN E-commerce

A responsive MERN starter inspired by the supplied reference screenshots. The visual system uses deep maroon, warm cream and muted gold, with Hindi-first branding and product cards.

## Requirements
- Node.js 18+
- MongoDB running locally or a MongoDB Atlas connection string

## Run locally

### 1. Backend
```bash
cd server
cp .env.example .env
npm install
npm run seed
npm run dev
```

### 2. Frontend (new terminal)
```bash
cd client
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally http://localhost:5173).

## Demo admin
After running `npm run seed`:
- Email: `admin@aghanya.in`
- Password: `Admin@123`

Change this password and JWT secret before deployment.

## Included
- Home page, product listing, product detail, cart, login, signup, about, contact, checkout and account/order history
- JWT authentication and bcrypt password hashing
- Product search/category filter/sort
- Admin product and order management APIs
- Seed data based on the products and indicative prices visible in the screenshots

## Notes
- Product images use remote Unsplash image URLs as replaceable placeholders. Replace them with your own product photos before production.
- Checkout creates an order record; payment gateway integration is intentionally not enabled.
- Add HTTPS, rate limiting, input validation, email verification, password reset, shipping/tax rules and production deployment configuration before launch.
