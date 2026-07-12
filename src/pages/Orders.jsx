import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api/axios';

// List view: /orders
const OrdersList = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders/my').then((res) => setOrders(res.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container page">Loading...</div>;

  return (
    <div className="container page">
      <h1>My Orders</h1>
      {orders.length === 0 ? (
        <p className="muted">You have no orders yet.</p>
      ) : (
        <table>
          <thead>
            <tr><th>Order ID</th><th>Date</th><th>Total</th><th>Status</th><th></th></tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o._id}>
                <td>{o._id.slice(-8)}</td>
                <td>{new Date(o.createdAt).toLocaleDateString()}</td>
                <td>${o.totalPrice.toFixed(2)}</td>
                <td><span className="badge">{o.status}</span></td>
                <td><Link to={`/orders/${o._id}`}>View</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

// Detail view: /orders/:id
export const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    api.get(`/orders/${id}`).then((res) => setOrder(res.data));
  }, [id]);

  if (!order) return <div className="container page">Loading...</div>;

  return (
    <div className="container page">
      <h1>Order #{order._id.slice(-8)}</h1>
      <p><span className="badge">{order.status}</span></p>

      <h3>Items</h3>
      {order.items.map((item) => (
        <div key={item.product} className="flex-between" style={{ marginBottom: 6 }}>
          <span>{item.name} x{item.quantity}</span>
          <span>${(item.price * item.quantity).toFixed(2)}</span>
        </div>
      ))}

      <h3>Shipping Address</h3>
      <p className="muted">
        {order.shippingAddress?.fullName}, {order.shippingAddress?.line1} {order.shippingAddress?.line2},{' '}
        {order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.postalCode},{' '}
        {order.shippingAddress?.country}
      </p>

      <h3>Payment</h3>
      <p className="muted">Method: {order.paymentMethod} · Paid: {order.isPaid ? 'Yes' : 'No'}</p>

      <h3>Totals</h3>
      <div className="flex-between"><span>Items</span><span>${order.itemsPrice.toFixed(2)}</span></div>
      <div className="flex-between"><span>Shipping</span><span>${order.shippingPrice.toFixed(2)}</span></div>
      <div className="flex-between"><span>Tax</span><span>${order.taxPrice.toFixed(2)}</span></div>
      <div className="flex-between"><b>Total</b><b>${order.totalPrice.toFixed(2)}</b></div>
    </div>
  );
};

export default OrdersList;
