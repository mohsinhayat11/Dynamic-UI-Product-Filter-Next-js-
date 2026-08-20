import Link from "next/link";

const ProductCard = ({ product }) => {
  return (
    <article className="product-card">
      <div className="product-image-wrapper">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
        />
      </div>

      <div className="product-content">
        <span className="product-category">
          {product.category}
        </span>

        <h2 className="product-name">
          {product.name}
        </h2>

        <p className="product-description">
          {product.description}
        </p>

        <div className="product-footer">
          <span className="product-price">
            ${product.price.toFixed(2)}
          </span>

          <Link
            href={`/products/${product.id}`}
            className="details-button"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;