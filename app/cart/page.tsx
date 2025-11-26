"use client";
import { useCart } from "../store/useCart";

export default function CartPage() {
  const items = useCart((s) => s.items);
  const remove = useCart((s) => s.removeItem);
  const clear = useCart((s) => s.clear);

  const total = items.reduce((a,b) => a + b.price * b.qty, 0);

  return (
    <div>
      <h1>Your Cart</h1>
      {items.length === 0 ? <p>Cart empty</p> : (
        <>
          <ul>
            {items.map(i => (
              <li key={i.id} style={{marginBottom:10}}>
                <strong>{i.title}</strong> - ₹{i.price} x {i.qty}
                <button style={{marginLeft:8}} onClick={() => remove(i.id)}>Remove</button>
              </li>
            ))}
          </ul>
          <div>
            <strong>Total: ₹{total}</strong>
          </div>
          <div style={{marginTop:12}}>
            <button onClick={() => alert("Mock checkout complete!")}>Checkout</button>
            <button style={{marginLeft:8}} onClick={() => clear()}>Clear</button>
          </div>
        </>
      )}
    </div>
  );
}
