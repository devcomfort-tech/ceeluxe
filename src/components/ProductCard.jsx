import { useState } from 'react';
import { Link } from 'react-router-dom';
import useCartStore from '../store/cartStore';
import '../styles/productCard.css';

function ProductCard({ product }) {
  const addToCart = useCartStore(state => state.addToCart);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-link">
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
        />

        <h3 className="product-title">
          {product.title}
        </h3>
      </Link>

      <p className="product-price">
        ${product.price.toFixed(2)}
      </p>

      <button
        onClick={handleAdd}
        className={`add-btn ${added ? 'added' : ''}`}
      >
        {added ? 'Added ✓' : 'Add to Cart'}
      </button>
    </div>
  );
}

export default ProductCard;