import { notFound } from "next/navigation";

import products from "@/data/products.json";

import ProductDetails from "@/components/ProductDetails";

const getProduct = (id) => {
  return products.find(
    (product) => product.id === Number(id)
  );
};

export async function generateMetadata({ params }) {
  const { id } = await params;

  const product = getProduct(id);

  if (!product) {
    return {
      title: "Product Not Found | Product Store",
      description: "The requested product could not be found.",
    };
  }

  return {
    title: `${product.name} | Product Store`,
    description: product.description,
  };
}

const ProductDetailsPage = async ({ params }) => {
  const { id } = await params;

  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="details-page">
      <ProductDetails product={product} />
    </main>
  );
};

export default ProductDetailsPage;