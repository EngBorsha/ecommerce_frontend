import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="container">
        <Link to="/" className="brand">
  <img src="https://i.ibb.co.com/5WjfrzBz/Elegant-Logo-for-Elegance-Wear-with-Geometric-Accent.png" alt="Elegance Wear" style={{ height: '40px' }} />
</Link>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/cart">Cart{itemCount > 0 && <span className="cart-badge">{itemCount}</span>}</Link>
          {user ? (
            <>
              <Link to="/orders">My Orders</Link>
              {user.role === 'admin' && <Link to="/admin">Admin</Link>}
              <button onClick={handleLogout}>Logout ({user.name})</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
