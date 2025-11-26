"use client";
import { useState } from "react";
import { useCart } from "../../store/useCart";
import { useRouter } from "next/navigation";

export default function ProductDetailClient({ initialProduct }: { initialProduct: any }) {
  const [product, setProduct] = useState(initialProduct);
  const add = useCart((s) => s.addItem);
  const router = useRouter();

  const handleAdd = () => {
    add({ id: product.id, title: product.title, price: product.price, qty: 1, thumbnail: product.thumbnail });
  };

  const goNext = () => router.push(`/product/${Number(product.id) + 1}`);

  return (
    <div>
      <h1>{product.title}</h1>
      <img src={product.thumbnail} alt={product.title} style={{width:300,height:220,objectFit:"cover"}} />
      <p>Price: ₹{product.price}</p>
      <p>{product.description}</p>
      <div style={{display:"flex",gap:8,marginTop:12}}>
        <button onClick={handleAdd}>Add to cart</button>
        <button onClick={goNext}>Next product →</button>
      </div>
    </div>
  );
}
