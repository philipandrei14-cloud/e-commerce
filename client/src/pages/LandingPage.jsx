import { Link } from 'react-router-dom';

const collections = ['Men', 'Women', 'Streetwear'];

export default function LandingPage() {
  return (
    <main>
      <section className="mx-auto max-w-6xl px-4 py-20 text-center">
        <p className="mb-2 text-beige">Premium Minimalist Apparel</p>
        <h1 className="font-heading text-5xl font-bold">Wear Confidence. Wear Veloura.</h1>
        <p className="mx-auto mt-4 max-w-2xl text-zinc-400">Timeless essentials crafted with modern silhouettes, premium materials, and effortless comfort.</p>
        <Link to="/shop" className="mt-8 inline-block rounded bg-beige px-6 py-3 font-medium text-black transition hover:opacity-90">Shop Now</Link>
      </section>
      <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-10 md:grid-cols-3">
        {collections.map((item) => (
          <article key={item} className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-beige">
            <h2 className="font-heading text-2xl">{item}</h2>
            <p className="mt-2 text-zinc-400">Curated {item.toLowerCase()} essentials.</p>
          </article>
        ))}
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="mb-4 font-heading text-2xl">New Arrivals & Best Sellers</h2>
        <div className="rounded-xl border border-zinc-800 bg-gradient-to-r from-zinc-900 to-zinc-800 p-8">Discover signature drops designed for everyday elegance.</div>
      </section>
    </main>
  );
}
