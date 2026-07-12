import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => (
  <Link to={`/products/${product.slug || product._id}`} className="card">
    <img src={product.images?.[0] || 'https://placehold.co/300x200?text=No+Image'} alt={product.name} />
    <div className="card-body">
      <div className="card-title">{product.name}</div>
      <div className="muted" style={{ fontSize: 13 }}>{product.brand}</div>
      <div className="card-price">${product.price.toFixed(2)}</div>
    </div>
  </Link>
);

export default ProductCard;
