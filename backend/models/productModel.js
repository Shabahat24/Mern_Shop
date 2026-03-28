import mongoose from 'mongoose';

const productSchema = mongoose.Schema({
    name: { 
        type: String, 
        required: [true, 'Please add a product name'] 
    },
    image: { 
        type: String, 
        required: [true, 'Please add an image URL'] 
    },
    description: { 
        type: String, 
        required: [true, 'Please add a description'] 
    },
    price: { 
        type: Number, 
        required: [true, 'Please add a price'], 
        default: 0 
    }
}, { 
    timestamps: true 
});

const Product = mongoose.model('Product', productSchema);
export default Product;
