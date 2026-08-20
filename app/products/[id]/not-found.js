import Link from "next/link";

const ProductNotFound = () => {
  return (
    <main className="not-found-page">
      <div className="not-found-card">
        <div className="not-found-icon">?</div>

        <p className="not-found-eyebrow">
          PRODUCT NOT FOUND
        </p>

        <h1>We couldn't find that product</h1>

        <p className="not-found-description">
          The product you're looking for may have been
          removed, is unavailable, or doesn't exist.
        </p>

        <Link href="/" className="not-found-button">
          ← Back to Products
        </Link>
      </div>
    </main>
  );
};

export default ProductNotFound;