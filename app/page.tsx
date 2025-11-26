import ProductCard from "./components/ProductCard";
import { fetcher } from "./lib/fetcher";

export const revalidate = 60; // ISR 60s

export default async function Home() {
  const data = await fetcher("https://dummyjson.com/products?limit=20", { next: { revalidate: 60 } });
  const products = data.products ?? [];

  return (
    <div>
      <h1>Products</h1>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:16}}>
        {products.map((p: any) => (
          // ProductCard is client component, so use it directly in server component
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
