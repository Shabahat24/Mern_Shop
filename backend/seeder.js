import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/productModel.js';
import connectDB from './config/db.js';

dotenv.config();
connectDB();

const products = [
    { name: 'Ultra Headphones', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500', description: 'Noise cancelling wired headphones', price: 99 },
    { name: 'Smart Watch', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500', description: 'Keep track of your health', price: 199 },
    { name: 'Classic Camera',image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800&auto=format&fit=crop',description: 'Premium leather case camera', price: 450 },
    { name: 'Gaming Mouse', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500', description: 'Ergonomic high-DPI mouse', price: 49 },
    { name: 'Modern Phone', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500', description: '5G enabled sleek smartphone', price: 899 },
    { name: 'Design Laptop', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500', description: 'Powerful portable workstation', price: 1200 },
    { name: 'Sun Glasses', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500', description: 'UV protection stylish shades', price: 25 },
    { name: 'Leather Wallet', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=500', description: 'Minimalist slim card holder', price: 35 }
];

const importData = async () => {
    try {
        await Product.deleteMany();
        await Product.insertMany(products);
        console.log('Data Imported Successfully!');
        process.exit();
    } catch (error) {
        console.error(`Error with data import: ${error.message}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Product.deleteMany();
        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`Error with data destruction: ${error.message}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
