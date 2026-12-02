
import { Link } from "react-router";
import { categories, products } from "../constants/data";
import CategoryCard from "../components/CategoryCard";
import { useState, useEffect } from "react";

function CategoriesPage() {
  const totalProducts = products.length;

  const [allProducts, setAllProducts] = useState(() => {
  try {
    const savedProducts = localStorage.getItem("ceylonProducts");
    return savedProducts ? JSON.parse(savedProducts) : products;
  } catch {
    return products;
  }
});

useEffect(() => {
  const handleProductUpdate = (event) => {
    setAllProducts(
      Array.isArray(event.detail) ? event.detail : products
    );
  };

  const handleStorageChange = (event) => {
    if (event.key !== "ceylonProducts") return;

    try {
      setAllProducts(
        event.newValue ? JSON.parse(event.newValue) : products
      );
    } catch {
      setAllProducts(products);
    }
  };

  window.addEventListener("ceylonProductsUpdated", handleProductUpdate);
  window.addEventListener("storage", handleStorageChange);

  return () => {
    window.removeEventListener("ceylonProductsUpdated", handleProductUpdate);
    window.removeEventListener("storage", handleStorageChange);
  };
}, []);

  return (
    <main className="premium-categories-page">

      {/* HERO SECTION */}
      <section className="categories-hero">
        <div className="categories-hero-content">

          <span className="categories-eyebrow">
            CEYLON STYLE / OUR COLLECTION
          </span>

          <h1>
            Discover Your
            <strong> Own Style.</strong>
          </h1>

          <p>
            Explore thoughtfully selected fashion collections
            designed to bring elegance and confidence to every moment.
          </p>

          <div className="categories-hero-info">
            <span>{String(categories.length).padStart(2, "0")} COLLECTIONS</span>
            <span className="categories-hero-divider"></span>
            <span>{String(totalProducts).padStart(2, "0")} PRODUCTS</span>
          </div>

          <Link to="/shop" className="categories-hero-btn">
            EXPLORE ALL PRODUCTS <span>↗</span>
          </Link>

        </div>

        <div className="categories-3d-scene">

        <div className="gold-orbit orbit-one"></div>
        <div className="gold-orbit orbit-two"></div>
        <div className="gold-orbit orbit-three"></div>

        <div className="gold-3d-core">
          <div className="gold-core-inner">
            <span className="gold-crown">♛</span>
            <span className="gold-core-text">CS</span>
            <span className="gold-core-caption">CEYLON STYLE</span>
          </div>
        </div>

        <div className="gold-particle particle-one"></div>
        <div className="gold-particle particle-two"></div>
        <div className="gold-particle particle-three"></div>

        <div className="gold-3d-label">
          <span>THE ART OF LUXURY</span>
          <span>EST. 2026</span>
        </div>

      </div>
      </section>

      
    {/* CATEGORY COLLECTIONS */}
    <section className="categories-container">

      <div className="categories-heading">
        <div>
          <span>THE COLLECTION / 01</span>
          <h2>Shop By Category</h2>
          <p>
            Find the perfect style for every occasion.
          </p>
        </div>

        <div className="categories-heading-note">
          CURATED FOR YOU
        </div>
      </div>

      {/* CATEGORY CARDS */}
      <div className="premium-category-grid">

        {categories.map((category, index) => {

          const categoryProducts = allProducts.filter(
            (product) => product.category === category.id
          );

          return (
            <CategoryCard
              key={category.id}
              category={category}
              image={categoryProducts[0]?.image}
              productCount={categoryProducts.length}
              index={index}
            />
          );
        })}

      </div>

          {/* CATEGORY QUICK LINKS */}
      <div className="categories-quick-links">

        <span className="categories-quick-label">
          EXPLORE COLLECTIONS
        </span>

        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/shop?category=${encodeURIComponent(category.id)}`}
            className="categories-quick-chip"
          >
            {category.name}
            <span>↗</span>
          </Link>
        ))}

      </div>
      <div className="categories-bottom-note">
        <span>CEYLON STYLE</span>
        <span>DEFINE YOUR OWN STYLE.</span>
      </div>

    </section>


    </main>
  );
}

export default CategoriesPage;
