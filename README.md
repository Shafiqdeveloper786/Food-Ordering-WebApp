# Massimo — Full-Stack Food Ordering Web App 🍕

Massimo is a premium, full-stack, production-ready Food Ordering Web Application built with the modern React/Next.js ecosystem. It supports direct credential signups, Google/Facebook OAuth logins, shopping cart state management, checkout with COD/Credit Card forms, Nodemailer SMTP email confirmations, and live order status tracking with countdown timers.

---

## 🚀 Technology Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Frontend**: [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Database ORM**: [Mongoose](https://mongoosejs.com/) (connecting to [MongoDB Atlas](https://www.mongodb.com/atlas/database))
- **Auth**: [Auth.js v5 (NextAuth.js Beta)](https://authjs.dev/) with MongoDB Adapter
- **Email Service**: [Nodemailer](https://nodemailer.com/) (Gmail SMTP App Password)
- **Timers**: `react-countdown`

---

## ⚙️ Configuration & Environment Setup

Create a `.env.local` file in the root directory and configure the following variables:

```env
# MongoDB Connection URI (Make sure to whitelist your IP in Atlas -> Network Access)
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/food-ordering?retryWrites=true&w=majority

# NextAuth Configuration Secrets
AUTH_SECRET=your_32_character_random_string
NEXTAUTH_SECRET=your_32_character_random_string
NEXTAUTH_URL=http://localhost:3000

# Google OAuth Client Credentials
GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Facebook OAuth Client Credentials
FACEBOOK_CLIENT_ID=your_facebook_client_id
FACEBOOK_CLIENT_SECRET=your_facebook_client_secret

# Nodemailer Gmail SMTP Configuration
EMAIL_USER=your_gmail_address@gmail.com
EMAIL_PASS=your_16_character_gmail_app_password
```

---

## 🛠️ OAuth Setup Instructions

### A. Google Developer Console
1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Under **APIs & Services** > **Credentials**, create an **OAuth 2.0 Client ID**.
3. Configure the settings:
   - **Authorized JavaScript origins**: `http://localhost:3000`
   - **Authorized redirect URIs**: `http://localhost:3000/api/auth/callback/google`

### B. Facebook Developer Portal
1. Go to [Facebook Developers](https://developers.facebook.com/).
2. Select your App and add the **Facebook Login** product.
3. Under **Facebook Login** > **Settings**:
   - **Valid OAuth Redirect URIs**: `http://localhost:3000/api/auth/callback/facebook`

---

## 🍕 Key Features

1. **Global Cart Context**: Dynamic client-side cart logic with persistent `localStorage` cache. Includes real-time quantity adjustments, options selection, and total amount calculation.
2. **Checkout Options**: Supports Cash on Delivery (COD) and Credit Card inputs (Name, Card Number, Expiry, CVC) with built-in format validation.
3. **Robust Security & Validation**: Account creation enforces secure password lengths, validated email syntaxes, and prevents duplicate registration when transitioning between social and credential providers.
4. **Nodemailer SMTP Engines**:
   - **Welcome Email**: Sent automatically upon credentials registration or first-time OAuth login.
   - **Order Confirmation Email**: Delivers a fully detailed HTML receipt featuring ordered items, delivery addresses, and tracking links immediately after order submission.
5. **Live Tracker Stepper**: Follows orders in real-time from `Pending` -> `Confirmed` -> `Preparing` -> `Out for Delivery` -> `Delivered` alongside an interactive countdown timer.
6. **Mobile Layout Resiliency**: Configured with custom global resets (`overflow-x-hidden` on `html`/`body`) and scaled stepper components to ensure a premium look on mobile and tablet screens without horizontal or vertical viewport layout breaking.

---

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js
=======
## 📦 Running the Application

```bash
# 1. Install dependencies
npm install

# 2. Run Next.js in development mode
npm run dev

# 3. Compile optimization bundle (Production Build)
npm run build
```


