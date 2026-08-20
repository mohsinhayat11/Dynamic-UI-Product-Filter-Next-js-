import products from "@/data/products.json";
import ProductList from "@/components/ProductList";

const HomePage = () => {
  return (
    <main className="page">
      <section className="hero">
        <p className="eyebrow">
          Premium Collection
        </p>

        <h1>Discover Our Products</h1>

        <p className="hero-description">
          Explore our carefully selected collection of
          quality products designed for everyday life.
        </p>
      </section>

      <ProductList products={products} />
    </main>
  );
};

export default HomePage;