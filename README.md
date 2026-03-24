# Bakery E-commerce Website

A professional bakery e-commerce website built with Next.js 14+, TypeScript, Tailwind CSS, and Firebase, tailored for the Vietnamese market.

## Features

- 🎨 Beautiful pastel-themed UI optimized for bakery products
- 🛒 Full e-commerce functionality (cart, checkout, orders)
- 💳 Vietnamese payment gateways (VNPay, MoMo, ZaloPay, COD)
- 🚚 Local delivery integration (Ahamove, Grab)
- 📱 Fully responsive design (mobile-first)
- 🔍 SEO optimized with structured data
- 🔐 Firebase Authentication
- 💬 Live chat integration (Zalo, Messenger)
- 📝 Blog/News section
- 🗺️ Google Maps integration

## Tech Stack

- **Frontend**: Next.js 16+ with App Router, React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **Backend**: Firebase (Firestore, Auth, Storage, Functions)
- **State Management**: Zustand
- **Form Handling**: React Hook Form + Zod
- **Payment**: VNPay, MoMo APIs
- **Maps**: Google Maps JavaScript API

## Getting Started

### Prerequisites

- Node.js 20+ and npm
- Firebase account
- Google Maps API key
- Payment gateway accounts (VNPay, MoMo - sandbox for development)

### Installation

1. Clone the repository:
   \`\`\`bash
   git clone <repository-url>
   cd bakery-ecommerce
   \`\`\`

2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Set up environment variables:
   \`\`\`bash
   cp .env.local.example .env.local
   \`\`\`

4. Update `.env.local` with your Firebase, Google Maps, and payment gateway credentials.

5. Initialize Firebase:
   \`\`\`bash

# Install Firebase CLI if not already installed

npm install -g firebase-tools

# Login to Firebase

firebase login

# Initialize Firebase project

firebase init
\`\`\`

Select the following options:

- Firestore
- Storage
- Hosting (optional)
- Functions (optional)

6. Deploy Firestore rules and indexes:
   \`\`\`bash
   firebase deploy --only firestore:rules
   firebase deploy --only firestore:indexes
   firebase deploy --only storage
   \`\`\`

### Development

Run the development server:
\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## Project Structure

\`\`\`
├── app/ # Next.js App Router pages
├── components/ # React components
│ ├── layout/ # Header, Footer, Navigation
│ ├── products/ # Product-related components
│ ├── cart/ # Shopping cart components
│ ├── checkout/ # Checkout flow components
│ ├── common/ # Reusable UI components
│ └── integrations/ # Third-party integrations
├── lib/ # Utility libraries
│ ├── firebase/ # Firebase configuration
│ ├── api/ # API helpers
│ └── utils/ # Utility functions
├── store/ # Zustand state stores
├── types/ # TypeScript type definitions
├── public/ # Static assets
├── firestore.rules # Firestore security rules
├── firestore.indexes.json # Firestore indexes
└── storage.rules # Firebase Storage rules
\`\`\`

## Code Quality

- **Linting**: ESLint with Next.js config
- **Formatting**: Prettier
- **Git Hooks**: Husky + lint-staged (auto-format on commit)

Run linting:
\`\`\`bash
npm run lint
\`\`\`

Run formatting:
\`\`\`bash
npm run format
\`\`\`

## Environment Variables

See `.env.local.example` for all required environment variables.

### Firebase Configuration

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

### Google Maps

- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`

### Payment Gateways

- VNPay: `VNPAY_TMN_CODE`, `VNPAY_HASH_SECRET`, `VNPAY_URL`, `VNPAY_RETURN_URL`
- MoMo: `MOMO_PARTNER_CODE`, `MOMO_ACCESS_KEY`, `MOMO_SECRET_KEY`, `MOMO_ENDPOINT`, `MOMO_RETURN_URL`, `MOMO_IPN_URL`

### Shipping

- Ahamove: `AHAMOVE_API_KEY`, `AHAMOVE_ENDPOINT`

## License

This project is private and proprietary.
