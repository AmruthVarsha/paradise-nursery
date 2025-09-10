import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increaseQty, decreaseQty, deleteItem, clearCart } from '../store/slices/cartSlice';
import { Link } from 'react-router-dom';

function CartPage() {
  const dispatch = useDispatch();
  const { items, totalQuantity, totalAmount } = useSelector(state => state.cart);
  const itemList = Object.values(items);

  const handleCheckout = () => {
    alert('Checkout Coming Soon!');
  };

  return (
    <div className="cart-page">
      <h2>Your Shopping Cart</h2>
      <p>Total plants: <strong>{totalQuantity}</strong></p>
      <p>Total cost: <strong>₹{totalAmount}</strong></p>

      {itemList.length === 0 ? (
        <div>
          <p>Your cart is empty.</p>
          <Link to="/products" className="btn-secondary">Continue Shopping</Link>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {itemList.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-thumb" />
                <div className="cart-details">
                  <h4>{item.name}</h4>
                  <p>Unit price: ₹{item.price}</p>
                  <div className="qty-controls">
                    <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
                    <button className="delete-btn" onClick={() => dispatch(deleteItem(item.id))}>Delete</button>
                  </div>
                </div>
                <div className="item-total">₹{item.qty * item.price}</div>
              </div>
            ))}
          </div>

          <div className="cart-actions">
            <Link to="/products" className="btn-secondary">Continue Shopping</Link>
            <button className="btn-primary" onClick={handleCheckout}>Checkout</button>
            <button className="btn-danger" onClick={() => dispatch(clearCart())}>Clear Cart</button>
          </div>
        </>
      )}
    </div>
  );
}

export default CartPage;
