import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import api from '../utils/api';

export default function DashboardPage() {
  const { auth } = useApp();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (auth) api.get('/orders/mine').then((res) => setOrders(res.data)).catch(() => setOrders([]));
  }, [auth]);

  if (!auth) return <Navigate to="/login" replace />;

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="font-heading text-3xl">Welcome, {auth.name}</h1>
      <p className="mt-2 text-zinc-400">Profile settings and order history.</p>
      <section className="mt-8">
        <h2 className="font-heading text-xl">Order History</h2>
        {orders.map((o) => (
          <article key={o._id} className="mt-3 rounded border border-zinc-800 p-3">
            <p>Order #{o._id.slice(-6)} - {o.status}</p>
            <p className="text-sm text-zinc-400">Total: ${o.total}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
