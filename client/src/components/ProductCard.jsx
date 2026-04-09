import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function ProductCard({ product }) {
  const { wishlist, setWishlist } = useApp();
  const inWishlist = wishlist.includes(product._id);

  return (
    <article className="group rounded-xl border border-zinc-800 bg-zinc-900/60 p-3 transition hover:-translate-y-1 hover:border-beige/60">
      <img src={product.images?.[0] || 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04'} alt={product.name} loading="lazy" className="h-72 w-full rounded-lg object-cover" />
      <div className="mt-3 flex items-start justify-between gap-2">
        <div>
          <h3 className="font-medium">{product.name}</h3>
          <p className="text-sm text-zinc-400">${product.price}</p>
        </div>
        <button onClick={() => setWishlist(inWishlist ? wishlist.filter((id) => id !== product._id) : [...wishlist, product._id])} className="text-lg">
          {inWishlist ? '♥' : '♡'}
        </button>
      </div>
      <Link to={`/product/${product._id}`} className="mt-3 inline-block text-sm text-beige">View details →</Link>
    </article>
  );
}
