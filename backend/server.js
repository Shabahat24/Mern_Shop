import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import productRoutes from './routes/productRoutes.js';

dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/products', productRoutes);

// Simple In-memory Cart handler
// Note: In production, this should be stored in a Database associated with a User Session
let cartItems = [];

app.get('/api/cart', (req, res) => {
  res.status(200).json(cartItems);
});

app.post('/api/cart', (req, res) => {
  const product = req.body;
  
  if (!product.name || !product.price) {
      return res.status(400).json({ message: "Invalid product data" });
  }
  
  cartItems.push(product);
  res.status(201).json(cartItems);
});

// Root Route
app.get('/', (req, res) => {
    res.send('API is running...');
});

// Error Handling Middleware
app.use((err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode);
    res.json({
        message: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
