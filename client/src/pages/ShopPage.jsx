import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import api from '../utils/api';

export default function ShopPage() {
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({ q: '', category: '', minPrice: '', maxPrice: '', size: '' });

  useEffect(() => {
    api.get('/products', { params: filters }).then((res) => setProducts(res.data)).catch(() => setProducts([]));
  }, [filters]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-6 font-heading text-3xl">Shop</h1>
      <div className="mb-6 grid gap-3 md:grid-cols-5">
        {Object.keys(filters).map((key) => (
          <input key={key} placeholder={key} className="rounded border border-zinc-700 bg-zinc-900 px-3 py-2" value={filters[key]} onChange={(e) => setFilters({ ...filters, [key]: e.target.value })} />
        ))}
      </div>
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => <ProductCard key={p._id} product={p} />)}
      </section>
    </main>
  );
}
