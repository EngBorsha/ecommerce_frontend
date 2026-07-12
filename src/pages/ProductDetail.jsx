import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/products/${id}`).then((res) => setProduct(res.data));
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      await addToCart(product._id, quantity);
      setMessage('Added to cart!');
      setTimeout(() => setMessage(''), 2000);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Could not add to cart');
    }
  };

  if (!product) return <div className="container page">Loading...</div>;

  return (
    <div className="container page">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
        <img
          src={product.images?.[0] || 'https://placehold.co/500x400?text=No+Image'}
          alt={product.name}
          style={{ width: '100%', borderRadius: 10 }}
        />
        <div>
          <h1>{product.name}</h1>
          <p className="muted">{product.brand} {product.category?.name && `· ${product.category.name}`}</p>
          <h2 className="card-price">${product.price.toFixed(2)}</h2>
          <p>{product.description}</p>
          <p className="muted">
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </p>

          <div style={{ display: 'flex', gap: 10, alignItems: 'center', margin: '16px 0' }}>
            <input
              type="number"
              min="1"
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              style={{ width: 70, padding: 8, borderRadius: 8, border: '1px solid #d1d5db' }}
            />
            <button className="btn" disabled={product.stock === 0} onClick={handleAddToCart}>
              Add to Cart
            </button>
          </div>
          {message && <p>{message}</p>}

          {product.numReviews > 0 && (
            <p>⭐ {product.rating.toFixed(1)} ({product.numReviews} reviews)</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
