import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function CartPage() {
  const { cart, setCart } = useApp();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const updateQty = (idx, quantity) => setCart(cart.map((item, i) => (i === idx ? { ...item, quantity: Math.max(1, quantity) } : item)));

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="mb-6 font-heading text-3xl">Your Cart</h1>
      {cart.map((item, i) => (
        <div key={`${item._id}-${i}`} className="mb-3 flex items-center justify-between rounded border border-zinc-800 p-3">
          <p>{item.name} ({item.size})</p>
          <div className="flex items-center gap-3">
            <input type="number" min="1" value={item.quantity} onChange={(e) => updateQty(i, Number(e.target.value))} className="w-16 rounded border border-zinc-700 bg-zinc-900 px-2 py-1"/>
            <span>${item.price * item.quantity}</span>
          </div>
        </div>
      ))}
      <p className="mt-6 text-xl">Total: ${total.toFixed(2)}</p>
      <Link to="/checkout" className="mt-4 inline-block rounded bg-beige px-6 py-3 text-black">Checkout</Link>
    </main>
  );
}
