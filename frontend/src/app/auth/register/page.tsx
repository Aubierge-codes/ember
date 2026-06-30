'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authApi } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import styles from '../login/page.module.css';

export default function RegisterPage() {
  const router = useRouter();
  const { setAuth } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((p) => ({ ...p, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirm) { setError('Passwords do not match.'); return; }
    setLoading(true);
    try {
      const { data } = await authApi.register({ name: form.name, email: form.email, password: form.password, role: 'user' });
      setAuth(data.access_token, data.user);
      router.push('/user/dashboard');
    } catch {
      setError('Registration failed. Try a different email.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <Link href="/" className={styles.logo}><span className={styles.logoE}>E</span>mber</Link>
        <h1 className={styles.title}>Create account</h1>
        <p className={styles.sub}>Join Ember and taste the extraordinary</p>
        <form onSubmit={handleSubmit} className={styles.form}>
          {[
            { key: 'name', label: 'Full Name', type: 'text', placeholder: 'Alex Henderson' },
            { key: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
            { key: 'password', label: 'Password', type: 'password', placeholder: '••••••••' },
            { key: 'confirm', label: 'Confirm Password', type: 'password', placeholder: '••••••••' },
          ].map(({ key, label, type, placeholder }) => (
            <div key={key} className={styles.field}>
              <label>{label}</label>
              <input
                className="input-field"
                type={type}
                placeholder={placeholder}
                value={form[key as keyof typeof form]}
                onChange={handle(key)}
                required
              />
            </div>
          ))}
          {error && <p className={styles.error}>{error}</p>}
          <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '13px' }} disabled={loading}>
            {loading ? 'Creating…' : 'Create Account →'}
          </button>
        </form>
        <p className={styles.switchLink}>Already have an account? <Link href="/auth/login">Sign in</Link></p>
      </div>
    </div>
  );
}
