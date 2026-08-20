import Link from "next/link";

const ProductDetails = ({ product }) => {
  const isInStock = product.stock > 0;

  return (
    <article className="product-details">
      <div className="details-image-section">
        <div className="details-image-wrapper">
          <img
            src={product.image}
            alt={product.name}
            className="details-image"
          />
        </div>
      </div>

      <div className="details-content">
        <div className="details-top">
          <span className="details-category">
            {product.category}
          </span>

          <span
            className={`stock-badge ${
              isInStock ? "in-stock" : "out-of-stock"
            }`}
          >
            {isInStock ? "In Stock" : "Out of Stock"}
          </span>
        </div>

        <h1 className="details-title">
          {product.name}
        </h1>

        <div className="details-rating">
          <span className="stars">★★★★★</span>
          <span>{product.rating} / 5</span>
        </div>

        <p className="details-price">
          ${product.price.toFixed(2)}
        </p>

        <div className="details-divider" />

        <div className="details-section">
          <h2>Description</h2>

          <p>{product.description}</p>
        </div>

        <div className="details-info">
          <div className="info-item">
            <span>Category</span>
            <strong>{product.category}</strong>
          </div>

          <div className="info-item">
            <span>Availability</span>
            <strong>
              {product.stock} units available
            </strong>
          </div>
        </div>

        <Link
          href="/"
          className="back-button"
        >
          ← Back to Products
        </Link>
      </div>
    </article>
  );
};

export default ProductDetails;