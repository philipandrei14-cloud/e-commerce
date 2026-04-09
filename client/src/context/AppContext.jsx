import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState(localStorage.getItem('vt_theme') || 'dark');
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem('vt_cart') || '[]'));
  const [wishlist, setWishlist] = useState(JSON.parse(localStorage.getItem('vt_wishlist') || '[]'));
  const [auth, setAuth] = useState(JSON.parse(localStorage.getItem('vt_auth') || 'null'));

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('vt_theme', theme);
  }, [theme]);

  useEffect(() => localStorage.setItem('vt_cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('vt_wishlist', JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => localStorage.setItem('vt_auth', JSON.stringify(auth)), [auth]);

  const value = useMemo(() => ({ theme, setTheme, cart, setCart, wishlist, setWishlist, auth, setAuth }), [theme, cart, wishlist, auth]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => useContext(AppContext);
