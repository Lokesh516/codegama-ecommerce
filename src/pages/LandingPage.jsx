import React, { useEffect, useState } from "react";
import { fetchProducts, fetchCategories } from "../services/api";
import ProductCard from "../components/ProductCard";
import Navbar from "../components/Navbar";
import "./LandingPage.css";

export default function LandingPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    Promise.all([fetchProducts(), fetchCategories()])
      .then(([prod, cats]) => {
        setProducts(prod);
        setCategories(["all", ...cats]);
      })
      .finally(() => setLoading(false));
  }, []);

  const filteredProducts =
    filter === "all" ? products : products.filter(p => p.category === filter);

  return (
    <div className="landing-page">
      <Navbar />

      <div className="categories">
        {categories.map(cat => (
          <button
            key={cat}
            className={filter === cat ? "active" : ""}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
        <button
          onClick={() => setFilter("all")}
          disabled={filter === "all"}
          className="clear-filter"
        >
          Clear Filter
        </button>
      </div>

      <div className="products">
        {loading ? (
          <p>Loading products...</p>
        ) : filteredProducts.length === 0 ? (
          <p>No products found.</p>
        ) : (
          filteredProducts.map(p => <ProductCard key={p.id} product={p} />)
        )}
      </div>
    </div>
  );
}
