import { notFound } from "next/navigation";
import { products } from "@/data/products";
import ProductDetails from "@/components/ProductDetails";

export function generateStaticParams() {
  return products
    .filter((product) => product.active !== false)
    .map((product) => ({
      slug: product.slug,
    }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const product = products.find(
    (item) => item.slug === slug && item.active !== false
  );

  if (!product) {
    return {
      title: "Product Not Found | Elightened Amino Research",
      description:
        "The requested research peptide is currently unavailable. Explore our collection of laboratory research compounds.",
    };
  }

  return {
    title: `${product.name} | Elightened Amino Research`,
    description:
      product.description ||
      `Explore ${product.name} from Elightened Amino Research. View product specifications, available vial strengths, and laboratory documentation. For research use only.`,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const product = products.find(
    (item) => item.slug === slug && item.active !== false
  );

  if (!product) notFound();

  return <ProductDetails product={product} />;
}
