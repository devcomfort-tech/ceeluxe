import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProduct } from '../services/api';
import useCartStore from '../store/cartStore';
import Loader from '../components/Loader';
import '../styles/details.css';

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const addToCart = useCartStore(state => state.addToCart);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProduct(id);
        setProduct(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <Loader />;
  if (!product) return <p>Product not found</p>;

  return (
    <div className="details">
      <div className="details-container">
        <img
          src={product.image}
          alt={product.title}
          className="details-image"
        />

        <div className="details-info">
          <h1>{product.title}</h1>

          <p className="details-category">
            {product.category}
          </p>

          <p className="details-price">
            ${product.price.toFixed(2)}
          </p>

          <p className="details-rating">
            ⭐ {product.rating.rate} ({product.rating.count} reviews)
          </p>

          <p className="details-description">
            {product.description}
          </p>

          <button
            onClick={() => addToCart(product)}
            className="details-btn"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;