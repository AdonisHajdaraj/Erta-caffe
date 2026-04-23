# Erta Coffee & Sweets

A modern, premium frontend website for a coffee shop and dessert business built with React.js and Bootstrap 5.

## Features

- **Home Page**: Hero section, featured products, about section, customer testimonials
- **Menu Page**: Filterable menu with categories (Coffee, Desserts, Drinks), search functionality
- **Product Details**: Detailed product view with related products
- **About Page**: Business story and image gallery
- **Contact Page**: Contact form and business information

## Tech Stack

- React.js with functional components and hooks
- React Router for navigation
- Bootstrap 5 for styling
- Bootstrap Icons
- Fake JSON data for menu items

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

To build the project for production:

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── HeroSection.jsx
│   ├── FeaturedProducts.jsx
│   ├── AboutSection.jsx
│   ├── Testimonials.jsx
│   ├── ProductCard.jsx
│   ├── CategoryFilter.jsx
│   └── SearchBar.jsx
├── pages/
│   ├── Home.jsx
│   ├── Menu.jsx
│   ├── ProductDetails.jsx
│   ├── About.jsx
│   └── Contact.jsx
├── data/
│   └── menuData.json
└── assets/
```
