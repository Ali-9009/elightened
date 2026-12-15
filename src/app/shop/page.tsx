import ShopClient from "@/components/shop/ShopClient";

export const metadata = {
  title: "Shop Research Peptides",
  description:
    "Explore Elightened's collection of research peptides and compounds intended exclusively for laboratory applications.",
};

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ search?: string }> }) {
  const params = await searchParams;
  return <ShopClient initialSearch={params?.search || ""} />;
}
