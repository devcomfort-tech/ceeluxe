import { useEffect, useState } from 'react';
import { getProducts } from '../services/api';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import '../styles/home.css';

function Home({ searchTerm }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch {
        setError('Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === "All" || product.category === category;

    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

       return matchesCategory && matchesSearch;
});

{filteredProducts.length === 0 ? (
  <p className="no-results">
    No products found for "{searchTerm}"
  </p>
) : (
  <div className="product-grid">
    {filteredProducts.map((product) => (
      <ProductCard
        key={product.id}
        product={product}
      />
    ))}
  </div>
)}


  const categories = [
    'All',
    ...new Set(products.map(product => product.category))
  ];

  if (loading) return <Loader />;
  if (error) return <p className="error">{error}</p>;

const categoryLabels = {
  "All": "All Categories",
  "men's clothing": "Men's Fashion",
  "women's clothing": "Women's Fashion",
  "electronics": "Electronics",
  "jewelery": "Accessories & Jewelry",
};
  
  return (
    <div className="home">
      <h4 className="page-title">Products</h4>

      <div className="filters">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="filter-select"
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>
              {categoryLabels[cat] || cat}  
            </option>
          ))}
        </select>
      </div>

      <div className="product-grid">
        {filteredProducts.map(product => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;