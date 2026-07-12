import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cart, subtotal, updateQuantity, removeItem } = useCart();
  const navigate = useNavigate();

  if (cart.items.length === 0) {
    return (
      <div className="container page">
        <h1>Your cart is empty</h1>
        <Link to="/" className="btn">Continue shopping</Link>
      </div>
    );
  }

  return (
    <div className="container page">
      <h1>Your Cart</h1>
      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {cart.items.map((item) => (
            <tr key={item.product}>
              <td style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <img src={item.image} alt={item.name} width={50} height={50} style={{ objectFit: 'cover', borderRadius: 6 }} />
                {item.name}
              </td>
              <td>${item.price.toFixed(2)}</td>
              <td>
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => updateQuantity(item.product, Number(e.target.value))}
                  style={{ width: 60, padding: 6 }}
                />
              </td>
              <td>${(item.price * item.quantity).toFixed(2)}</td>
              <td>
                <button className="btn danger" onClick={() => removeItem(item.product)}>Remove</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: 24, textAlign: 'right' }}>
        <h2>Subtotal: ${subtotal.toFixed(2)}</h2>
        <button className="btn" onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
      </div>
    </div>
  );
};

export default Cart;
