"use client";
import Link from "next/link";
import { useCart } from "../store/useCart";

export default function ProductCard({ product }: { product: any }) {
  const add = useCart((s) => s.addItem);
  const handleAdd = () =>
    add({ id: product.id, title: product.title, price: product.price, qty: 1, thumbnail: product.thumbnail });

  return (
    <div style={{border:"1px solid #eee",padding:12,borderRadius:6}}>
      <Link href={`/product/${product.id}`}>
        <img src={product.thumbnail} alt={product.title} style={{width:200,height:150,objectFit:"cover"}} />
      </Link>
      <h3>{product.title}</h3>
      <p>₹ {product.price}</p>
      <div style={{display:"flex",gap:8}}>
        <button onClick={handleAdd}className="cursor-pointer">Add to cart</button>
        <Link href={`/product/${product.id}`} className="cursor-pointer"><button>View</button></Link>
      </div>
    </div>
  );
}
