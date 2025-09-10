import React from 'react';
import { Link } from 'react-router-dom';

function Landing() {
  return (
    <div className="landing" style={{ 
      minHeight: '70vh',
      backgroundImage: 'url(https://via.placeholder.com/1200x600?text=Paradise+Nursery)', 
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      padding: '4rem',
      color: '#fff',
    }}>
      <div className="landing-content" style={{ maxWidth: 800, background: 'rgba(0,0,0,0.35)', padding: '2rem', borderRadius: 8 }}>
        <h2>Welcome to Paradise Nursery</h2>
        <p>
          Paradise Nursery brings lush green houseplants to your home. We carefully select healthy plants,
          provide friendly care tips, and package them safely — making it easy to bring nature indoors.
        </p>
        <Link to="/products" className="btn-primary">Get Started</Link>
      </div>
    </div>
  );
}

export default Landing;
