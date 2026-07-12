import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const { cart, subtotal, refreshCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '', line1: '', line2: '', city: '', state: '', postalCode: '', country: '', phone: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [error, setError] = useState('');
  const [placing, setPlacing] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError('');
    setPlacing(true);
    try {
      const { data } = await api.post('/orders', { shippingAddress: form, paymentMethod });
      await refreshCart();
      navigate(`/orders/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    } finally {
      setPlacing(false);
    }
  };

  if (cart.items.length === 0) {
    return <div className="container page"><h1>Nothing to checkout</h1></div>;
  }

  return (
    <div className="container page">
      <h1>Checkout</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 30 }}>
        <form className="form" style={{ margin: 0 }} onSubmit={handlePlaceOrder}>
          <h2>Shipping Address</h2>
          {error && <p className="error-text">{error}</p>}
          <input name="fullName" placeholder="Full name" value={form.fullName} onChange={handleChange} required />
          <input name="line1" placeholder="Address line 1" value={form.line1} onChange={handleChange} required />
          <input name="line2" placeholder="Address line 2 (optional)" value={form.line2} onChange={handleChange} />
          <input name="city" placeholder="City" value={form.city} onChange={handleChange} required />
          <input name="state" placeholder="State" value={form.state} onChange={handleChange} />
          <input name="postalCode" placeholder="Postal code" value={form.postalCode} onChange={handleChange} required />
          <input name="country" placeholder="Country" value={form.country} onChange={handleChange} required />
          <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />

          <h2>Payment Method</h2>
          <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
            <option value="cod">Cash on delivery</option>
            <option value="card">Card (demo)</option>
          </select>

          <button className="btn" type="submit" disabled={placing}>
            {placing ? 'Placing order...' : 'Place Order'}
          </button>
        </form>

        <div className="card" style={{ padding: 20, height: 'fit-content' }}>
          <h2>Order Summary</h2>
          {cart.items.map((item) => (
            <div key={item.product} className="flex-between" style={{ marginBottom: 8 }}>
              <span>{item.name} x{item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <hr />
          <div className="flex-between"><b>Subtotal</b><b>${subtotal.toFixed(2)}</b></div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
