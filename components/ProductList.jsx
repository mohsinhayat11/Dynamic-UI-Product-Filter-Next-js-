import ProductCard from "./ProductCard";

const ProductList = ({ products }) => {
  if (!products.length) {
    return (
      <div className="empty-state">
        <h2>No products found</h2>
        <p>
          We couldn't find any products to display.
        </p>
      </div>
    );
  }

  return (
    <section className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </section>
  );
};

export default ProductList;