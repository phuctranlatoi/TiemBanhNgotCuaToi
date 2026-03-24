# Project Setup Guide

This document provides step-by-step instructions for setting up the Bakery E-commerce Website project.

## ✅ Completed Setup Steps

### 1. Next.js Project Initialization

- ✅ Next.js 16+ with TypeScript
- ✅ App Router enabled
- ✅ Tailwind CSS v4 configured
- ✅ ESLint configured

### 2. Dependencies Installed

- ✅ Firebase SDK (Firestore, Auth, Storage)
- ✅ Zustand (state management)
- ✅ React Hook Form + Zod (form handling & validation)
- ✅ Prettier (code formatting)
- ✅ Husky + lint-staged (git hooks)

### 3. Tailwind CSS Configuration

- ✅ Custom bakery theme with pastel colors
- ✅ Color palette: pink, peach, cream, mint, lavender
- ✅ Brand colors: primary, secondary, accent
- ✅ Neutral colors: brown shades, gray shades

### 4. Folder Structure

```
✅ components/
   ✅ layout/
   ✅ products/
   ✅ cart/
   ✅ checkout/
   ✅ common/
   ✅ integrations/
✅ lib/
   ✅ firebase/
   ✅ api/
   ✅ utils/
✅ store/
✅ types/
```

### 5. Firebase Configuration

- ✅ Firebase config file created (`lib/firebase/config.ts`)
- ✅ Firestore security rules (`firestore.rules`)
- ✅ Firestore indexes (`firestore.indexes.json`)
- ✅ Storage security rules (`storage.rules`)
- ✅ Firebase hosting config (`firebase.json`)

### 6. Environment Variables

- ✅ `.env.local.example` template created
- ✅ `.env.local` file created (needs actual credentials)

### 7. Code Quality Tools

- ✅ ESLint with Next.js and Prettier configs
- ✅ Prettier configuration
- ✅ Git hooks (pre-commit) with lint-staged
- ✅ Format and lint scripts in package.json

## 🔧 Required Manual Setup

### 1. Firebase Project Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select existing one
3. Enable the following services:
   - **Firestore Database** (Native mode)
   - **Authentication** (Email/Password provider)
   - **Storage**
   - **Functions** (optional, for later)

4. Get your Firebase configuration:
   - Go to Project Settings > General
   - Scroll to "Your apps" section
   - Click "Web" icon to add a web app
   - Copy the configuration values

5. Update `.env.local` with your Firebase credentials:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_actual_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

6. Deploy Firestore rules and indexes:

```bash
firebase login
firebase init  # Select Firestore, Storage
firebase deploy --only firestore:rules
firebase deploy --only firestore:indexes
firebase deploy --only storage
```

### 2. Google Maps API Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable **Maps JavaScript API**
4. Create API credentials (API Key)
5. Restrict the API key to your domain
6. Update `.env.local`:

```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

### 3. Payment Gateway Setup (Development)

#### VNPay Sandbox

1. Register for VNPay sandbox account
2. Get TMN Code and Hash Secret
3. Update `.env.local`:

```env
VNPAY_TMN_CODE=your_vnpay_tmn_code
VNPAY_HASH_SECRET=your_vnpay_hash_secret
```

#### MoMo Sandbox

1. Register for MoMo sandbox account
2. Get Partner Code, Access Key, and Secret Key
3. Update `.env.local`:

```env
MOMO_PARTNER_CODE=your_momo_partner_code
MOMO_ACCESS_KEY=your_momo_access_key
MOMO_SECRET_KEY=your_momo_secret_key
```

### 4. Shipping Integration (Optional for MVP)

#### Ahamove

1. Register for Ahamove API access
2. Get API key
3. Update `.env.local`:

```env
AHAMOVE_API_KEY=your_ahamove_api_key
```

## 🚀 Running the Project

1. Ensure all environment variables are set in `.env.local`
2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## 📝 Next Steps

After completing the manual setup above, you can proceed with:

1. **Task 1.1**: Set up testing infrastructure (Jest, React Testing Library, fast-check)
2. **Task 2**: Define core TypeScript types and interfaces
3. **Task 3**: Complete Firebase configuration (client-side setup)
4. Continue with remaining tasks in the implementation plan

## 🔍 Verification

To verify the setup is correct:

1. Check that the dev server starts without errors:

```bash
npm run dev
```

2. Check that linting works:

```bash
npm run lint
```

3. Check that formatting works:

```bash
npm run format:check
```

4. Verify Firebase connection (after adding credentials):
   - The app should not throw Firebase initialization errors
   - Check browser console for any Firebase-related errors

## 📚 Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Tailwind CSS v4 Documentation](https://tailwindcss.com/docs)
- [Zustand Documentation](https://zustand-demo.pmnd.rs/)

## ⚠️ Important Notes

- Never commit `.env.local` to version control
- Use sandbox/test credentials for development
- Switch to production credentials only when deploying to production
- Keep Firebase security rules strict
- Test payment flows with sandbox accounts only
