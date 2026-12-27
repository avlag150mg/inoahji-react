import React from 'react';
import { Link } from 'react-router-dom';
import data from '../data/data.json';

function imagePath(path) {
  if (!path) return '';
  return path.startsWith('/') || /^https?:\/\//.test(path) ? path : `/${path}`;
}

export default function StoreGrid() {
  const products = data?.products ?? [];
  return (
    <div className="storeGrid">
      {products.slice(0, 4).map((product, index) => (
        <Link className="productCard" to="/store" key={product.id}>
          <div className="productCard__visual">
            <img src={imagePath(product.img)} alt={product.name || 'iNOAHJI garment'} loading="lazy" decoding="async" />
            <span className="productCard__number">0{index + 1}</span>
            <span className="productCard__quick">VIEW PIECE ↗</span>
          </div>
          <div className="productCard__meta">
            <span className="productCard__name">{product.name}</span>
            <span className="productCard__price">${product.price}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
