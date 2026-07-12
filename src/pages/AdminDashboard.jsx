import React, { useEffect, useState } from 'react';
import api from '../api/axios';

const emptyForm = { name: '', description: '', price: '', stock: '', brand: '', category: '', images: '' };

const AdminDashboard = () => {
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  const loadAll = async () => {
    const [p, c, o] = await Promise.all([
      api.get('/products', { params: { limit: 100 } }),
      api.get('/categories'),
      api.get('/orders'),
    ]);
    setProducts(p.data.products);
    setCategories(c.data);
    setOrders(o.data);
  };

  useEffect(() => { loadAll(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const resetForm = () => { setForm(emptyForm); setEditingId(null); };

  const handleSubmitProduct = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      images: form.images ? form.images.split(',').map((s) => s.trim()) : [],
    };
    try {
      if (editingId) {
        await api.put(`/products/${editingId}`, payload);
        setMessage('Product updated');
      } else {
        await api.post('/products', payload);
        setMessage('Product created');
      }
      resetForm();
      loadAll();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error saving product');
    }
  };

  const handleEdit = (p) => {
    setEditingId(p._id);
    setForm({
      name: p.name,
      description: p.description,
      price: p.price,
      stock: p.stock,
      brand: p.brand || '',
      category: p.category?._id || '',
      images: (p.images || []).join(', '),
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    await api.delete(`/products/${id}`);
    loadAll();
  };

  const handleStatusChange = async (orderId, status) => {
    await api.put(`/orders/${orderId}/status`, { status });
    loadAll();
  };

  return (
    <div className="container page">
      <h1>Admin Dashboard</h1>

      <div style={{ display: 'flex', gap: 10, margin: '16px 0' }}>
        <button className={`btn ${tab !== 'products' ? 'secondary' : ''}`} onClick={() => setTab('products')}>Products</button>
        <button className={`btn ${tab !== 'orders' ? 'secondary' : ''}`} onClick={() => setTab('orders')}>Orders</button>
      </div>

      {tab === 'products' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 30 }}>
          <form className="form" style={{ margin: 0 }} onSubmit={handleSubmitProduct}>
            <h2>{editingId ? 'Edit Product' : 'New Product'}</h2>
            {message && <p className="muted">{message}</p>}
            <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
            <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} rows={3} required />
            <input name="price" type="number" step="0.01" placeholder="Price" value={form.price} onChange={handleChange} required />
            <input name="stock" type="number" placeholder="Stock" value={form.stock} onChange={handleChange} required />
            <input name="brand" placeholder="Brand" value={form.brand} onChange={handleChange} />
            <select name="category" value={form.category} onChange={handleChange}>
              <option value="">-- Category --</option>
              {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
            <input name="images" placeholder="Image URLs (comma separated)" value={form.images} onChange={handleChange} />
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn" type="submit">{editingId ? 'Update' : 'Create'}</button>
              {editingId && <button className="btn secondary" type="button" onClick={resetForm}>Cancel</button>}
            </div>
          </form>

          <div>
            <h2>Products ({products.length})</h2>
            <table>
              <thead><tr><th>Name</th><th>Price</th><th>Stock</th><th></th></tr></thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p._id}>
                    <td>{p.name}</td>
                    <td>${p.price.toFixed(2)}</td>
                    <td>{p.stock}</td>
                    <td style={{ display: 'flex', gap: 8 }}>
                      <button className="btn secondary" onClick={() => handleEdit(p)}>Edit</button>
                      <button className="btn danger" onClick={() => handleDelete(p._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div>
          <h2>All Orders ({orders.length})</h2>
          <table>
            <thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id}>
                  <td>{o._id.slice(-8)}</td>
                  <td>{o.user?.name} ({o.user?.email})</td>
                  <td>${o.totalPrice.toFixed(2)}</td>
                  <td>
                    <select value={o.status} onChange={(e) => handleStatusChange(o._id, e.target.value)}>
                      <option value="pending">pending</option>
                      <option value="processing">processing</option>
                      <option value="shipped">shipped</option>
                      <option value="delivered">delivered</option>
                      <option value="cancelled">cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
