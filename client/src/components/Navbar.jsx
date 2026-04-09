import { Link, NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { cart, wishlist, theme, setTheme, auth } = useApp();

  return (
    <header className="sticky top-0 z-20 border-b border-zinc-800/60 bg-zinc-950/90 backdrop-blur dark:bg-zinc-950/90">
      <nav className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <Link to="/" className="font-heading text-xl font-bold tracking-wide">Veloura Threads</Link>
        <div className="flex items-center gap-4 text-sm">
          {['/', '/shop', '/cart', '/dashboard'].map((to, i) => (
            <NavLink key={to} to={to} className={({ isActive }) => `transition hover:text-beige ${isActive ? 'text-beige' : ''}`}>
              {['Home', 'Shop', `Cart (${cart.length})`, auth ? 'Dashboard' : 'Login'][i]}
            </NavLink>
          ))}
          <span>♡ {wishlist.length}</span>
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="rounded border border-zinc-700 px-2 py-1">
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>
      </nav>
    </header>
  );
}
