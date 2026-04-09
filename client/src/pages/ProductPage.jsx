import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import api from '../utils/api';

export default function ProductPage() {
  const { id } = useParams();
  const { cart, setCart } = useApp();
  const [product, setProduct] = useState(null);
  const [size, setSize] = useState('M');

  useEffect(() => {
    api.get(`/products/${id}`).then((res) => setProduct(res.data));
  }, [id]);

  if (!product) return <main className="p-6">Loading...</main>;

  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-2">
      <img src={product.images?.[0] || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab'} alt={product.name} className="w-full rounded-xl object-cover" />
      <div>
        <h1 className="font-heading text-3xl">{product.name}</h1>
        <p className="mt-2 text-zinc-300">${product.price}</p>
        <p className="mt-4 text-zinc-400">{product.description || 'Premium quality piece crafted for all-day confidence.'}</p>
        <select value={size} onChange={(e) => setSize(e.target.value)} className="mt-4 rounded border border-zinc-700 bg-zinc-900 px-3 py-2">
          {(product.sizes?.length ? product.sizes : ['S', 'M', 'L', 'XL']).map((s) => <option key={s}>{s}</option>)}
        </select>
        <button onClick={() => setCart([...cart, { ...product, size, quantity: 1 }])} className="mt-4 block rounded bg-beige px-6 py-3 text-black">Add to Cart</button>
        <section className="mt-8">
          <h2 className="font-heading text-xl">Reviews</h2>
          {(product.reviews || []).map((r) => <p key={r._id} className="mt-2 text-sm text-zinc-400">{r.userId?.name}: {r.comment} ({r.rating}/5)</p>)}
        </section>
      </div>
    </main>
  );
}
