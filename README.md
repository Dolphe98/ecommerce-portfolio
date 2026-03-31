# 🛍️ Modern E-Commerce Storefront | React Architecture

A high-performance, responsive e-commerce front-end application designed to showcase advanced React state management, dynamic cart calculation, and premium UI/UX principles. Built with **React**, **Vite**, and **Tailwind CSS v4**.

![E-Commerce Preview](https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=80&w=1000)

## 🚀 Live Demo
[https://ecommerce-portfolio-rho.vercel.app/]

## 🧠 Technical Architecture & Features

### 1. Complex Global State (The Shopping Cart)
The core of this application is a fully functional shopping cart engine. It utilizes React `useState` to manage a complex array of objects, demonstrating critical data manipulation skills:
* **Dynamic Array Updates:** Adding new products to the cart and handling quantity increments for duplicate items.
* **Real-Time Calculation:** Utilizing JavaScript array methods (`.reduce()`) to calculate subtotals, taxes, and final cart totals on the fly.
* **State Lifting:** Passing cart state and update functions down through multiple component levels (Product Grid -> App -> Cart Drawer).

### 2. State-Driven Checkout ("Demo Mode")
Simulated a secure checkout flow. The application handles user intent by capturing the final cart state and triggering a UI alert to demonstrate where the frontend would securely hand off the payload to a payment processing API like Stripe or Shopify.

### 3. Conversion-Optimized UI/UX
* **Responsive Grid Architecture:** Engineered a fluid `CSS Grid` layout that gracefully scales from single-column mobile views to multi-column desktop displays.
* **Micro-Interactions:** Implemented smooth hover states, image scaling, and slide-out cart drawer animations to create a tactile, premium shopping experience.
* **Clean Component Structure:** Separated UI concerns into modular, reusable components (`Navbar`, `ProductCard`, `Cart`, `Hero`).

## 🛠️ Tech Stack
* **Framework:** React.js (Functional Components, Hooks)
* **Build Tool:** Vite (for lightning-fast HMR and optimized production builds)
* **Styling:** Tailwind CSS v4
* **Deployment:** Vercel

## 💾 The Mock Data Structure
This application is decoupled from a backend, utilizing a robust hardcoded JSON structure to simulate a live inventory API payload.

```javascript
{
  id: "prod_01",
  name: "Minimalist Chronograph Watch",
  price: 249.99,
  category: "Accessories",
  image: "...",
  inStock: true,
  description: "A sleek, matte-black timepiece engineered for everyday wear."
}