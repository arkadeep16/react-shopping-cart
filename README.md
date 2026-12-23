# React Shopping Cart

A full-stack demo store built with React, Vite, Express, Sequelize, and SQLite.

## Features

- Browse products and add them to a persistent cart.
- Search product names and keywords; filter by category and sort by price or rating.
- Review delivery options, checkout, and view placed orders.
- Track a selected product in an order using its estimated delivery date. Tracking progress is simulated from the order and ETA; it does not connect to a carrier.
- Run focused tests for product filtering and estimated tracking progress.

## Run locally

Use Node.js 22 or newer. Start the API and frontend in separate terminals:

```sh
cd ecommerce-backend
npm install
npm run dev
```

```sh
npm install
npm run dev
```

The frontend runs on the Vite development server and proxies `/api` requests to the backend on port 3000.

## Tests

```sh
npm test
```

## Screenshots

### Home
![Home page](home.jpg)

### Checkout
![Checkout page](checkout.jpg)

### Orders
![Orders page](orders.jpg)

### Tracking
![Tracking page](tracking.jpg)
