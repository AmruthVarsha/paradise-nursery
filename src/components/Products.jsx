import React from 'react';
import products from '../data/products';
import ProductCard from './ProductCard';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../store/slices/cartSlice';

function Products() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const grouped = products.reduce((acc, p) => {
    (acc[p.category] = acc[p.category] || []).push(p);
    return acc;
  }, {});

  const handleAdd = (product) => {
    dispatch(addItem(product));
  };

  return (
    <div>
      <h2>Plants</h2>
      {Object.entries(grouped).map(([category, items]) => (
        <section key={category}>
          <h3>{category}</h3>
          <div className="products-grid">
            {items.map(p => (
              <ProductCard 
                key={p.id} 
                product={p} 
                onAdd={handleAdd}
                isAdded={!!cartItems[p.id]}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default Products;
