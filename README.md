# CeeLuxe

CeeLuxe is a modern React e-commerce application built with Vite. It allows users to browse products, search by name, filter by category, view product details, and manage a shopping cart.

## Features

- Product listing
- Live product search
- Category filtering
- Product details page
- Shopping cart with quantity controls
- Remove individual items
- Clear cart
- Responsive design
- Newsletter subscription section
- Modern UI inspired by Figma

---

## Technologies Used

- React
- Vite
- React Router DOM
- Zustand (State Management)
- CSS
- Fake Store API

---

## Prerequisites

Before running the project, make sure you have installed:

- Node.js (v18 or later recommended)
- npm

Verify your installation:

```bash
node -v
npm -v
```

---

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
```

Example:

```bash
git clone https://github.com/yourusername/ceeluxe.git
```

---

### 2. Navigate into the project folder

```bash
cd ceeluxe
```

---

### 3. Install dependencies

```bash
npm install
```

This installs all required packages listed in `package.json`.

---

## Running the Project

Start the development server:

```bash
npm run dev
```

Vite will display something similar to:

```text
Local: http://localhost:5173/
```

Open the URL in your browser.

---

## Build for Production

To create an optimized production build:

```bash
npm run build
```

---

## Preview Production Build

After building:

```bash
npm run preview
```

---

## Project Structure

```text
src/
│
├── assets/
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── CartDrawer.jsx
│   ├── Loader.jsx
│   └── ProductCard.jsx
│
├── pages/
│   ├── Home.jsx
│   └── ProductDetails.jsx
│
├── services/
│   └── api.js
│
├── store/
│   └── cartStore.js
│
├── styles/
│   ├── header.css
│   ├── Footer.css
│   ├── cartDrawer.css
│   ├── home.css
│   ├── details.css
│   └── productCard.css
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## Available Scripts

### Start Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## Main Functionality

### Product Search

- Search products by typing into the search bar.
- Results update instantly as you type.

### Category Filter

Choose a category from the dropdown to display only matching products.

### Shopping Cart

- Add products to the cart.
- Increase or decrease quantity.
- Remove an item completely.
- Clear the entire cart.
- View subtotal, shipping fee, and total price.

---

## API

This project uses the Fake Store API:

https://fakestoreapi.com/

---

## Troubleshooting

### Dependencies are missing

Run:

```bash
npm install
```

### Development server won't start

Delete `node_modules` and `package-lock.json`, then reinstall:

```bash
rm -rf node_modules
rm package-lock.json
npm install
npm run dev
```

For Windows PowerShell:

```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
npm run dev
```

---

## License

This project is for educational and portfolio purposes.