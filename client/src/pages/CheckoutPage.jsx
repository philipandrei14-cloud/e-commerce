import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import api from '../utils/api';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, setCart, auth } = useApp();
  const [form, setForm] = useState({ fullName: '', address: '', city: '', postalCode: '', country: '', paymentMethod: 'Mock Card' });

  const submit = async (e) => {
    e.preventDefault();
    if (!auth) return navigate('/login');
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    await api.post('/orders', { items: cart, shippingAddress: form, paymentMethod: form.paymentMethod, total });
    setCart([]);
    navigate('/dashboard');
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="mb-6 font-heading text-3xl">Checkout</h1>
      <form onSubmit={submit} className="space-y-3">
        {['fullName', 'address', 'city', 'postalCode', 'country'].map((f) => (
          <input key={f} required placeholder={f} className="w-full rounded border border-zinc-700 bg-zinc-900 px-3 py-2" value={form[f]} onChange={(e) => setForm({ ...form, [f]: e.target.value })} />
        ))}
        <select className="w-full rounded border border-zinc-700 bg-zinc-900 px-3 py-2" value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}>
          <option>Mock Card</option>
          <option>Stripe (Coming Soon)</option>
        </select>
        <button className="rounded bg-beige px-6 py-3 text-black">Place Order</button>
      </form>
    </main>
  );
}
