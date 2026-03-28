import { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const Home = ({ setCartCount }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products');
        setProducts(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch products. Is the backend running?');
        setLoading(false);
      }
    };
    
    const fetchCartCount = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/cart');
        setCartCount(data.length);
      } catch (err) {
        console.error('Error fetching cart count');
      }
    };

    fetchProducts();
    fetchCartCount();
  }, [setCartCount]);

  const addToCart = async (product) => {
    try {
      await axios.post('http://localhost:5000/api/cart', product);
      const { data } = await axios.get('http://localhost:5000/api/cart');
      setCartCount(data.length);
      alert(`${product.name} added to cart!`);
    } catch (err) {
      alert('Error adding item to cart');
    }
  };

  if (loading) return <div className="container"><h2>Loading products...</h2></div>;
  if (error) return <div className="container"><h2 style={{color: 'red'}}>{error}</h2></div>;

  return (
    <div>
      <h2>Our Premium Products</h2>
      <div className="product-grid">
        {products.length === 0 ? (
           <p>No products found. Did you run the seeder?</p>
        ) : (
          products.map(p => (
            <ProductCard key={p._id} product={p} addToCart={addToCart} />
          ))
        )}
      </div>
    </div>
  );
};

export default Home;
