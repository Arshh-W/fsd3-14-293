import { useEffect, useState } from 'react';
import './Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await fetch('https://dummyjson.com/products?limit=30');
        if (!response.ok) {
          throw new Error(`Product request failed (${response.status})`);
        }

        const data = await response.json();
        setProducts(data.products.slice(0, 30));
      } catch (requestError) {
        setError(requestError instanceof Error ? requestError.message : 'Unable to load products.');
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  return (
    <section className="products" aria-labelledby="products-heading">
      <header className="products__header">
        <div>
          <p className="products__eyebrow">CURATED FOR YOU</p>
          <h1 id="products-heading">Our Products</h1>
        </div>
        {!loading && !error && (
          <p className="products__count">{products.length} products</p>
        )}
      </header>

      {loading && <p className="products__message">Loading products...</p>}
      {error && <p className="products__message products__message--error">{error}</p>}

      {!loading && !error && (
        <div className="products__grid">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-card__image-wrap">
                <img
                  className="product-card__image"
                  src={product.thumbnail}
                  alt={product.title}
                  loading="lazy"
                />
              </div>
              <div className="product-card__details">
                <p className="product-card__category">{product.category}</p>
                <h2 className="product-card__title">{product.title}</h2>
                <p className="product-card__description">{product.description}</p>
                <div className="product-card__footer">
                  <p className="product-card__price">${product.price.toFixed(2)}</p>
                  <button className="product-card__button" type="button">
                    Add to cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default Products;
