
import { Link } from "react-router";

function CategoryCard({ category, image, productCount, index = 0 }) {
  return (
    <Link
      to={`/shop?category=${category.id}`}
      className="premium-category-card"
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
