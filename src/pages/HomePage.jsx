
import { useState, useEffect } from "react";
import { Link } from "react-router";
import {categories,products as initialProducts
} from "../constants/data";
import ProductCard from "../components/ProductCard";

function HomePage({ onAdd }) {
  const [products, setProducts] = useState(() => {
  try {
    const savedProducts = localStorage.getItem("ceylonProducts");

    return savedProducts
      ? JSON.parse(savedProducts)
      : initialProducts;
  } catch {
    return initialProducts;
  }
});

// Listen for product updates
useEffect(() => {
  const handleProductUpdate = (event) => {
    setProducts(
      Array.isArray(event.detail)
        ? event.detail
        : initialProducts
    );
  };

  const handleStorageChange = (event) => {
    if (event.key !== "ceylonProducts") return;

    try {
      setProducts(
        event.newValue
          ? JSON.parse(event.newValue)
          : initialProducts
      );
    } catch {
      setProducts(initialProducts);
    }
  };

  window.addEventListener(
    "ceylonProductsUpdated",
    handleProductUpdate
  );

  window.addEventListener("storage", handleStorageChange);

  return () => {
    window.removeEventListener(
      "ceylonProductsUpdated",
      handleProductUpdate
    );

    window.removeEventListener("storage", handleStorageChange);
  };
}, []);

  const featuredProducts = categories
    .map((category) =>
      products.find((product) => product.category === category.id)
    )
    .filter(Boolean);

  const newArrivals = [...products].slice(-4).reverse();

  const socialLinks = [
    { name: "Instagram", icon: "◎", url: "https://www.instagram.com/" },
    { name: "Facebook", icon: "f", url: "https://www.facebook.com/" },
    { name: "TikTok", icon: "♪", url: "https://www.tiktok.com/" },
    { name: "Pinterest", icon: "P", url: "https://www.pinterest.com/" }
  ];

  return (
    <main className="home-page">

      
      {/* HERO SECTION - PREMIUM EDITORIAL */}
      <section className="hero-section overflow-hidden">
        <div className="container-fluid px-0">
          <div className="row g-0 align-items-stretch">

            {/* LEFT CONTENT */}
            <div className="col-12 col-lg-6 d-flex align-items-center">
              <div className="hero-content w-100">

                <span className="hero-subtitle">
                  NEW SEASON · COLLECTION 2026
                </span>

                <h1>
                  Timeless Style,
                  <br />
                  Made in <span>Ceylon.</span>
                </h1>

                <p className="hero-description">
                  Discover thoughtfully selected fashion,
                  premium quality and timeless designs
                  created to express your individuality.
                </p>

                {/* HERO BUTTONS */}
                <div className="hero-actions">

                  <Link to="/shop" className="btn hero-btn">
                    SHOP THE COLLECTION
                    <span>→</span>
                  </Link>

                  <Link
                    to="/categories"
                    className="hero-secondary-btn"
                  >
                    BROWSE CATEGORIES
                  </Link>

                </div>

                {/* TRUST LABELS */}
                <div className="hero-trust d-flex flex-wrap gap-3">
                  <span>PREMIUM QUALITY</span>
                  <span>ISLANDWIDE DELIVERY</span>
                </div>

                {/* BRAND STATISTICS */}
                <div className="hero-stats">

                  <div className="hero-stat-item">
                    <strong>{categories.length.toString().padStart(2, "0")}</strong>
                    <span>COLLECTIONS</span>
                  </div>

                  <div className="hero-stat-divider"></div>

                  <div className="hero-stat-item">
                    <strong>{products.length}+</strong>
                    <span>STYLES</span>
                  </div>

                  <div className="hero-stat-divider"></div>

                  <div className="hero-stat-item">
                    <strong>25</strong>
                    <span>DISTRICTS</span>
                  </div>

                </div>

              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="col-12 col-lg-6">

              <div className="hero-image position-relative w-100 h-100 overflow-hidden">

                <div className="hero-image-glow"></div>

                <img
                  src="/images/hero-model.jpg"
                  alt="Ceylon Style 2026 premium fashion collection"
                  className="hero-model w-100 h-100"
                />

                <div className="hero-image-caption">
                  <span>CEYLON STYLE</span>
                  <p>DEFINE YOUR OWN STYLE</p>
                </div>

                <div className="hero-image-number">
                  01 / 26
                </div>

                {/* FEATURED COLLECTION BADGE */}
                <div className="hero-featured-badge">
                  <span>THE NEW EDIT</span>
                  <strong>2026</strong>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>


      {/* BRAND FEATURES */}
      <section className="home-service-strip">
        <div className="container py-4">
          <div className="row g-3 text-center">

            <div className="col-6 col-md-3">
              <span>✧</span>
              <p>Premium Quality</p>
            </div>

            <div className="col-6 col-md-3">
              <span>↗</span>
              <p>Islandwide Delivery</p>
            </div>

            <div className="col-6 col-md-3">
              <span>♡</span>
              <p>Customer Support</p>
            </div>

            <div className="col-6 col-md-3">
              <span>✦</span>
              <p>Latest Collections</p>
            </div>

          </div>
        </div>
      </section>

      
        {/* SHOP BY CATEGORY */}
        <section className="category-section py-5">
          <div className="container-fluid category-wide-container">

          <div className="row align-items-center mb-4 gy-3">
            <div className="col-12 col-md-8">
              <span className="section-label">FIND YOUR STYLE</span>
              <h2 className="category-main-title">Shop By Category</h2>
              <p className="category-main-description">
                Explore collections made for every style.
              </p>
            </div>

            <div className="col-12 col-md-4 d-flex justify-content-md-end">
              <Link to="/categories" className="category-view-all-btn">
                VIEW ALL COLLECTIONS
                <span>→</span>
              </Link>
            </div>
          </div>

            <div className="row g-4">
              {categories.map((category) => {
                const categoryProduct = products.find(
                  (product) => product.category === category.id
                );

                const productCount = products.filter(
                  (product) => product.category === category.id
                ).length;

                return (
                  <div className="col-12 col-sm-6 col-lg-3" key={category.id}>
                    <Link
                      to={`/shop?category=${category.id}`}
                      className="luxury-category-card"
                    >
                      <div className="luxury-category-image">

                        <img
                          src={categoryProduct?.image}
                          alt={category.name}
                          loading="lazy"
                        />

                        <div className="luxury-category-overlay"></div>

                        <span className="luxury-category-count">
                          {String(productCount).padStart(2, "0")} PRODUCTS
                        </span>

                        <div className="luxury-category-bottom">
                          <h3>{category.name}</h3>
                          <span>EXPLORE COLLECTION ↗</span>
                        </div>

                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>

          </div>
        </section>
        

        {/* FEATURED PRODUCTS */}
        <section className="featured-products-section py-5">
          <div className="container-fluid featured-wide-container">
              <div className="row align-items-center gy-3 mb-4">
              <div className="col-12 col-md-8">
                <span className="section-label">
                  HANDPICKED FOR YOU
                </span>

                <h2 className="featured-main-title">
                  Featured Products
                </h2>

                <p className="featured-main-description">
                  Discover our most loved fashion selections.
                </p>
              </div>

              <div className="col-12 col-md-4 d-flex justify-content-md-end">
                <Link to="/shop" className="featured-shop-btn">
                  SHOP ALL PRODUCTS <span>→</span>
                </Link>
              </div>
            </div>
            
                        
          {/* PRODUCT IMAGE MARQUEE */}
          <section className="product-marquee-section">

            {[false, true].map((reverse) => (
              <div
                className="product-marquee-track-wrapper"
                key={String(reverse)}
              >
                <div
                  className={`product-marquee-track ${
                    reverse ? "marquee-right" : "marquee-left"
                  }`}
                >
                  {[...products, ...products].map((product, index) => (
                    <Link
                      to="/shop"
                      className="marquee-product-card"
                      key={`${product.id}-${index}`}
                    >
                      <div className="marquee-product-image">
                        <img
                          src={product.image}
                          alt={product.name || product.title || "Fashion product"}
                          loading="lazy"
                        />
                      </div>

                      <div className="marquee-product-info">
                        <h4>{product.name || product.title}</h4>
                        <span>EXPLORE PRODUCT ↗</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}

          </section>
        </div>
      </section>

        {/* EDITORIAL COLLECTION */}
        <section className="home-editorial-section">
          <div className="container-fluid px-0">
            <div className="row g-0 align-items-stretch">

              {/* EDITORIAL IMAGE */}
              <div className="col-12 col-lg-6">
                <div className="home-editorial-image">
                  <img
                    src="/images/hero-model.jpg"
                    alt="Ceylon Style premium fashion collection"
                    loading="lazy"
                  />

                  <div className="editorial-image-label">
                    CEYLON STYLE — 2026
                  </div>
                </div>
              </div>

              {/* EDITORIAL CONTENT */}
              <div className="col-12 col-lg-6 d-flex align-items-center">
                <div className="home-editorial-content w-100">

                  <span className="editorial-eyebrow">
                    THE NEW SEASON / 2026
                  </span>

                  <h2>
                    Fashion Is More Then Just{""}
                    <span>Clothing.</span>
                  </h2>

                  <p>
                    It's an expression of who you are.
                    Discover pieces that bring your personality
                    to life with timeless elegance and premium style.
                  </p>

                  <Link to="/shop" className="home-editorial-btn">
                    DISCOVER THE COLLECTION
                    <span>↗</span>
                  </Link>

                  <div className="editorial-bottom-note">
                    <span>✦ PREMIUM FASHION</span>
                    <span>✦ DEFINE YOUR OWN STYLE</span>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>
      
    {/* NEW ARRIVALS */}
    <section className="container py-5 home-new-arrivals">

      <div className="home-section-heading d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <div>
          <span className="section-label">JUST DROPPED</span>
          <h2>New Arrivals</h2>
          <p>Fresh styles. New possibilities.</p>
        </div>
        <Link to="/shop" className="featured-shop-btn">
          VIEW ALL PRODUCTS <span>→</span>
        </Link>
      </div>
      <div className="row g-4">
        {newArrivals.map((product) => (
          <div className="col-6 col-lg-3 d-flex" key={product.id}>
            <ProductCard product={product} onAdd={onAdd} />
          </div>
        ))}
      </div>
    </section>
      
      {/* WHY CHOOSE US */}
      <section className="home-benefits-section py-5">
        <div className="container">

          <div className="home-benefits-heading text-center">
            <span className="section-label">THE CEYLON PROMISE</span>
            <h2>Shopping With Confidence</h2>
            <p>
              We believe great fashion deserves a great experience.
            </p>
          </div>

          <div className="row g-4 home-benefits-grid">

            <div className="col-12 col-md-4">
              <div className="home-benefit-card h-100">
                <div className="benefit-icon-wrapper">
                  <span className="benefit-icon">✧</span>
                </div>
                <h4>Premium Quality</h4>
                <p>
                  Carefully selected fashion for everyday confidence.
                </p>
                <span className="benefit-card-line"></span>
              </div>
            </div>

            <div className="col-12 col-md-4">
              <div className="home-benefit-card h-100">
                <div className="benefit-icon-wrapper">
                  <span className="benefit-icon">↗</span>
                </div>
                <h4>Islandwide Delivery</h4>
                <p>
                  Your favourite fashion delivered across Sri Lanka.
                </p>
                <span className="benefit-card-line"></span>
              </div>
            </div>

            <div className="col-12 col-md-4">
              <div className="home-benefit-card h-100">
                <div className="benefit-icon-wrapper">
                  <span className="benefit-icon">♡</span>
                </div>
                <h4>Customer First</h4>
                <p>
                  Friendly support to make shopping easier.
                </p>
                <span className="benefit-card-line"></span>
              </div>
            </div>

          </div>
        </div>
      </section>

      
      {/* SOCIAL MEDIA */}
      <section className="home-social-section">
        <div className="container">

          <div className="home-social-heading text-center">
            <span className="section-label">JOIN OUR COMMUNITY</span>
            <h2>Follow Our Style.</h2>
            <p>
              Get inspired. Stay connected. Discover more.
            </p>
          </div>

          <div className="home-social-links">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow Ceylon Style on ${social.name}`}
                title={social.name}
                className={`home-social-card social-${social.name.toLowerCase()}`}
              >
                <span className="social-card-icon">
                  {social.icon}
                </span>
              </a>
            ))}
          </div>

          <div className="home-social-bottom">
            <span>CEYLON STYLE</span>
            <span>DEFINE YOUR OWN STYLE</span>
          </div>

        </div>
      </section> 

    </main>
  );
}

export default HomePage;
