import ProductDetailClient from "./ProductDetailClient";
import { fetcher } from "../../lib/fetcher";

export const revalidate = 60;

export default async function ProductPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const product = await fetcher(`https://dummyjson.com/products/${id}`, { next: { revalidate: 60 } });
  return <ProductDetailClient initialProduct={product} />;
}
