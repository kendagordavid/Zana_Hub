import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { allProducts, getProduct } from "@/lib/data";
import { ProductDetailView } from "./product-detail-view";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  return { title: product?.name ?? "Product" };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <p>Product not found.</p>
        <Button className="mt-4" render={<Link href="/products" />}>
          Back to shop
        </Button>
      </div>
    );
  }

  return <ProductDetailView product={product} />;
}
