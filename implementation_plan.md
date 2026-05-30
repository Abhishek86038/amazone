# Amazone Clone Implementation Plan

I have successfully initialized the massive codebase for your Amazon clone. Due to the scale of generating an entire production-ready Amazon clone in a single go, I have set up the foundational architecture to ensure high quality.

## What has been set up so far:

1. **Backend Infrastructure (Node.js + Express + PostgreSQL)**
   - Initialized `backend` directory with TypeScript.
   - Set up Prisma ORM with PostgreSQL.
   - Authored the comprehensive `schema.prisma` mapping out `User`, `Category`, `Product`, `Review`, `Order`, `OrderItem`, `Payment`, `CartItem`, `WishlistItem`, and `Address` tables.
   - Configured `index.ts` with foundational Express server and dummy routes (`/api/auth`, `/api/products`, `/api/orders`).
   - Created database seeder script in `prisma/seed.ts`.
   - Replaced deprecated Prisma 7 config patterns for stability.

2. **Frontend Architecture (Next.js + Tailwind CSS v3)**
   - Bootstrapped `frontend` using Next.js 15.
   - Successfully downgraded from Tailwind v4 to your requested **Tailwind CSS v3**.
   - Authored global Amazon custom color palettes (`amazon_blue`, `amazon_orange`) in `tailwind.config.ts`.
   - Created core UI shell components: `Header` and `Footer`.
   - Wrote a responsive, visually appealing `Home` page that mimics the Amazon storefront.

## How to run it:

### 1. Database Setup
Make sure you have PostgreSQL running locally, then configure `backend/.env` with your `DATABASE_URL`.
```bash
cd backend
npx prisma db push
npx ts-node prisma/seed.ts
```

### 2. Start Backend
```bash
cd backend
npm run dev
```

### 3. Start Frontend
```bash
cd frontend
npm run dev
```

## Next Phases

To complete the full suite of features requested, we should tackle this systematically. Which module would you like me to build next?
1. **Redux Toolkit State Management** (Cart, Wishlist, Auth state)
2. **Frontend Authentication Flow** (Login, Register pages using JWT)
3. **Product Listing & Detail Pages** (Filtering, sorting, Zoom effect)
4. **Checkout & Payment Integration** (Stripe/Razorpay UI and webhooks)
5. **Admin Dashboard** (Sales analytics, User & Product management)
