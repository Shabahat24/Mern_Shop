import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/cart');
        setCart(data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching cart');
        setLoading(false);
      }
    };
    fetchCart();
  }, []);

  const total = cart.reduce((acc, item) => acc + item.price, 0);

  if (loading) return <div className="container"><h2>Loading your cart...</h2></div>;

  return (
    <div>
      <h2>Your Shopping Cart</h2>
      {cart.length === 0 ? (
        <div>
          <p>Your cart is empty.</p>
          <Link to="/">Go back to shop</Link>
        </div>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div style={{ flex: 1 }}>
                <h4>{item.name}</h4>
                <p>${item.price}</p>
              </div>
            </div>
          ))}
          <div className="total-section">
            <h3>Subtotal ({cart.length} items): ${total.toFixed(2)}</h3>
            <button style={{ maxWidth: '300px' }} onClick={() => alert('Proceeding to Checkout...')}>
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
