import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import api from '../utils/api';

export default function AuthPage() {
  const navigate = useNavigate();
  const { setAuth } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (!form.email.includes('@') || form.password.length < 6) return setError('Enter a valid email and 6+ char password.');
    try {
      const route = isLogin ? '/auth/login' : '/auth/register';
      const payload = isLogin ? { email: form.email, password: form.password } : form;
      const { data } = await api.post(route, payload);
      localStorage.setItem('vt_token', data.token);
      setAuth(data.user);
      navigate('/dashboard');
    } catch {
      setError('Authentication failed.');
    }
  };

  return (
    <main className="mx-auto max-w-md px-4 py-10">
      <h1 className="mb-6 font-heading text-3xl">{isLogin ? 'Login' : 'Register'}</h1>
      <form onSubmit={submit} className="space-y-3">
        {!isLogin && <input required placeholder="name" className="w-full rounded border border-zinc-700 bg-zinc-900 px-3 py-2" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />}
        <input required placeholder="email" className="w-full rounded border border-zinc-700 bg-zinc-900 px-3 py-2" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input required type="password" placeholder="password" className="w-full rounded border border-zinc-700 bg-zinc-900 px-3 py-2" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button className="w-full rounded bg-beige px-6 py-3 text-black">{isLogin ? 'Sign In' : 'Create Account'}</button>
      </form>
      <button onClick={() => setIsLogin(!isLogin)} className="mt-4 text-sm text-zinc-400">{isLogin ? 'Need an account? Register' : 'Already have an account? Login'}</button>
    </main>
  );
}
