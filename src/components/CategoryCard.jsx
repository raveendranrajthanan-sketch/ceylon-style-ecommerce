
import { Link } from "react-router";
import { useEffect, useRef } from "react";

function CategoryCard({ category, image, productCount, index = 0 }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;

    if (!card) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          card.classList.add("category-revealed");
          observer.unobserve(card);
        }
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    observer.observe(card);

    return () => observer.disconnect();
  }, []);

  return (
    <Link
      ref={cardRef}
      to={`/shop?category=${category.id}`}
      className="premium-category-card category-scroll-reveal"
      style={{
        "--reveal-delay": `${index * 140}ms`,
      }}
    >
      <div className="category-image-wrapper">

        {image && (
          <img
            src={image}
            alt={category.name}
            loading="lazy"
          />
        )}

        <span className="category-product-count">
          {String(productCount).padStart(2, "0")} PRODUCTS
        </span>

        <span className="category-card-number">
          0{index + 1}
        </span>

        <div className="category-image-overlay">

          <span className="category-explore-text">
            EXPLORE COLLECTION
          </span>

          <span className="category-overlay-arrow">
            ↗
          </span>

        </div>
      </div>

      <div className="category-card-content">

        <div>
          <h3>{category.name}</h3>
          <p>{category.description}</p>
        </div>

        <span className="category-arrow">↗</span>

      </div>
    </Link>
  );
}

export default CategoryCard;
