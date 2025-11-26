"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "../store/useCart";

export default function Header() {
  const items = useCart((s) => s.items);
  const totalQty = items.reduce((a, b) => a + b.qty, 0);
  const router = useRouter();
  return (
    <header style={{display:"flex",justifyContent:"space-between",padding:12,alignItems:"center",borderBottom:"1px solid #eee"}}>
      <div style={{display:"flex",gap:12,alignItems:"center"}}>
        <Link href="/"><h2>Amazon-Mini</h2></Link>
      </div>
      <nav>
        <button onClick={() => router.push("/cart")} style={{marginRight:12}}>
          Cart ({totalQty})
        </button>
      </nav>
    </header>
  );
}
