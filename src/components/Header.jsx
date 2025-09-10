import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Header() {
  const location = useLocation();
  const totalQty = useSelector((state) => state.cart.totalQuantity);

  return (
    <header className="site-header">
      <div className="header-left">
        <h1 className="brand"><Link to="/">Paradise Nursery</Link></h1>
      </div>
      <nav className="header-nav">
        {location.pathname !== '/products' && <Link to="/products">Products</Link>}
        {location.pathname !== '/cart' && <Link to="/cart">Cart</Link>}
      </nav>
      <div className="cart-icon">
        <Link to="/cart" aria-label="shopping cart">
          🛒
          <span className="cart-count">{totalQty}</span>
        </Link>
      </div>
    </header>
  );
}

export default Header;
