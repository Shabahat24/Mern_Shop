import { Link } from 'react-router-dom';

const Navbar = ({ cartCount }) => {
  return (
    <nav>
      <Link to="/" style={{ marginLeft: 0 }}>
        <h3>MERN Shop</h3>
      </Link>
      <div>
        <Link to="/">Home</Link>
        <Link to="/cart">Cart {cartCount > 0 && `(${cartCount})`}</Link>
      </div>
    </nav>
  );
};

export default Navbar;
