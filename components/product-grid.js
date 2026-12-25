"use client";

import { useStore, formatPrice } from "./store-context";
import products from "./products";

const categories = ["All", "Fashion", "baby care", "Electronics", "Lifestyle"];

export default function ProductGrid({ featured = false }) {
  const { addToCart, search, category, setCategory } = useStore();
  const term = search.trim().toLowerCase();
  const shown = products.filter((product) => {
    const matchesCategory = category === "All"
      || product.category.toLowerCase() === category.toLowerCase();
    return matchesCategory && product.name.toLowerCase().includes(term);
  });
  const visibleProducts = featured ? shown.slice(0, 4) : shown;

  return (
    <>
      {!featured && (
        <div className="filters" aria-label="Filter products by category">
          {categories.map((item) => (
            <button
              className={`filter${category === item ? " active" : ""}`}
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item === "All" ? "All products" : item}
            </button>
          ))}
        </div>
      )}
      {visibleProducts.length > 0 ? (
        <div className="products">
          {visibleProducts.map((product) => (
            <article className="product" key={product.id}>
              <div className="product-image">
                <img src={`/${product.image}`} alt={product.name} loading="lazy" />
                {product.badge && <span className="tag">{product.badge}</span>}
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <div className="product-meta">
                  <span className="price">{formatPrice(product.price)}</span>
                  <button className="add" type="button" onClick={() => addToCart(product.id)}>
                    ADD +
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="empty">No products found.</p>
      )}
    </>
  );
}
