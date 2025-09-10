import React from 'react';

function ProductCard({ product, onAdd, disabled }) {
  return (
    <div className="product-card">
      <img className="thumb" src={product.image} alt={product.name} />
      <div className="product-info">
        <h3>{product.name}</h3>
        <p>₹{product.price}</p>
        <button
          className="add-btn"
          onClick={() => onAdd(product)}
          disabled={disabled}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}


export default ProductCard;
