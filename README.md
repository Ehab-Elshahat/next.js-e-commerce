# 🛒 Next.js E-commerce Website

A full-featured **E-commerce web application** built with **Next.js (App Router)**.  
The project includes dynamic product pages, cart management, checkout flow, user profile, and order tracking — all designed with modern UI using **Tailwind CSS** and connected to **Firebase** for authentication and data storage.

---

## 🚀 Features

### 🔍 Product Browsing
- Browse all products with clean UI
- Dynamic product pages (`/products/[id]`)
- Display product details, price, and available variations

### 🛒 Shopping Cart
- Add / Remove products
- Update quantity
- Cart stored in global state (Zustand / Context)

### 💳 Checkout Flow
**Step-by-step checkout:**
1. Cart page  
2. Shipping Address page  
3. Payment page (placeholder or integration ready)

### 👤 User Profile
- Full profile page `/profile`
- View order history (orders page)
- Saved addresses
- User settings

### 📦 Orders System
- Place orders via checkout
- Save orders in Firestore
- Display all user orders in cards with status colors
- Order details page (optional)

### 🔐 Authentication
Using **Firebase Auth**:
- Sign up / Sign in
- Password reset
- Protect user-related pages

### 📡 Database
Using **Firebase Firestore**:
- Products
- Users
- Orders
- Addresses

### 🎨 UI & Styling
- Tailwind CSS
- Reusable components
- Responsive design (Mobile-first)

---

## 🧱 Tech Stack

| Category | Technologies |
|---------|--------------|
| Framework | **Next.js 14 (App Router)** |
| UI | **Tailwind CSS** |
| State Management | Zustand / Context API |
| Database | Firebase Firestore |
| Auth | Firebase Authentication |
| Deployment | Vercel |
| Language | JavaScript |

---



