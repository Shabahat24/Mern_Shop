# MERN Ecommerce Simple Shop

A simple, beginner-friendly MERN (MongoDB, Express, React, Node.js) stack e-commerce application. This project demonstrates basic product fetching from a database and a simple in-memory shopping cart implementation.

## Features
- Full-stack CRUD (Backend API + Frontend UI)
- MongoDB integration using Mongoose
- Data seeding script for easy setup
- Responsive product grid with React
- Shopping cart with real-time count updates
- Clean and modern CSS styling

## Prerequisites
- Node.js (version 14 or higher)
- MongoDB Community Server (running at `localhost:27017`)
- npm or yarn

## Installation & Setup

### 1. Clone or Download the Project
Ensure you have the following folder structure:
- `mern-ecommerce/backend/`
- `mern-ecommerce/frontend/`

### 2. Database Configuration
By default, the backend expects MongoDB to be running at:
`mongodb://127.0.0.1:27017/mern_shop`

If you are using MongoDB Atlas or a different local port, update the `MONGO_URI` in `backend/.env`.

### 3. Setup Backend
    cd backend
    npm install

    # Seed the database with demo products
    npm run data:import

    # Start the server in development mode
    npm run dev

The backend will be running at `http://localhost:5000`.

### 4. Setup Frontend
Open a new terminal window:
    cd frontend
    npm install

    # Start the Vite development server
    npm run dev

The frontend will be running at `http://localhost:5173`.

## Usage
1. Open your browser to `http://localhost:5173`.
2. Browse the "Premium Products" imported via the seeder.
3. Click "Add to Cart" on any product.
4. Observe the cart count update in the Navigation bar.
5. Click "Cart" to view your selected items and total price.

## Troubleshooting
- **Database Connection Error**: Ensure your MongoDB service is running. On Windows, check "Services.msc". On Mac/Linux, use `brew services start mongodb-community`.
- **CORS Errors**: The backend is configured to allow requests from `http://localhost:5173`. If your frontend runs on a different port, update the CORS configuration in `backend/server.js`.
- **No Products Appearing**: Ensure you ran `npm run data:import` in the `backend` directory to populate the database.

## Project Structure Explained
- `backend/server.js`: Main entry point for the Express API.
- `backend/config/db.js`: MongoDB connection logic using Mongoose.
- `backend/models/`: Database schemas (Product).
- `backend/seeder.js`: Script to populate/clear dummy data.
- `frontend/src/App.jsx`: Main React component with routing.
- `frontend/src/pages/`: Contains the Home and Cart page components.
- `frontend/src/components/`: Reusable UI components like Navbar and ProductCard.
