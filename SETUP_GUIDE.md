# MERN E-Commerce Setup Guide

## Quick Setup Steps

### 1. **MongoDB Atlas** (Cloud Database)
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for a free account
3. Create a new project and cluster
4. Get your connection string from "Connect" > "Drivers"
5. Copy the URI and replace `username:password` with your credentials
6. Add it to `.env` as `MONGO_URI`

**Example:**
```
MONGO_URI=mongodb+srv://youruser:yourpass@cluster.mongodb.net/mern-ecommerce?retryWrites=true&w=majority
```

---

### 2. **Stripe** (Payment Processing)
1. Go to [stripe.com](https://stripe.com)
2. Sign up for a free account
3. Go to Developers > API Keys
4. Copy your **Secret Key** (starts with `sk_test_`)
5. Add it to `.env` as `STRIPE_SECRET_KEY`

**Example:**
```
STRIPE_SECRET_KEY=sk_test_51234567890abcdefghijklmnop
```

---

### 3. **Cloudinary** (Image Hosting)
1. Go to [cloudinary.com](https://cloudinary.com)
2. Sign up for a free account
3. Go to Dashboard
4. Copy your:
   - **Cloud Name** → `CLOUDINARY_CLOUD_NAME`
   - **API Key** → `CLOUDINARY_API_KEY`
   - **API Secret** → `CLOUDINARY_API_SECRET`

**Example:**
```
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=123456789
CLOUDINARY_API_SECRET=abcdefghijklmnop
```

---

### 4. **Upstash Redis** (Session & Cache Storage)
1. Go to [upstash.com](https://upstash.com)
2. Sign up for a free account
3. Create a Redis database
4. Copy the **UPSTASH_REDIS_URL** from the console
5. Add it to `.env` as `UPSTASH_REDIS_URL`

**Example:**
```
UPSTASH_REDIS_URL=rediss://default:password@endpoint:port
```

---

### 5. **JWT Secrets** (Authentication)
Generated secure secrets are included in the `.env` file below.

---

## Your Current .env File
See the `.env` file in the project root - it has been pre-configured with:
✅ Secure JWT secrets (auto-generated)
✅ Development environment settings
❌ MongoDB URI (add your MongoDB Atlas connection)
❌ Stripe key (add your Stripe secret key)
❌ Cloudinary credentials (add your Cloudinary details)
❌ Upstash Redis URL (add your Redis URL)

---

## Next Steps
1. **Gather credentials** from each service (follow links above)
2. **Update `.env`** with your credentials
3. **Restart the servers** (they'll auto-reload)
4. **Test the app** at http://localhost:5173

---

## Optional: Run Without External Services
If you just want to test the UI without external services:
- The app will still load at http://localhost:5173
- Some features (payments, database) won't work until configured
- You can still browse the UI and test the frontend
