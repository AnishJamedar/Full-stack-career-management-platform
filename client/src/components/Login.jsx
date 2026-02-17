import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginRequest, attachToken } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

const Login = () => {
  const navigate = useNavigate();
  const { setSession } = useAuth();
  const [form, setForm] = useState({ email: 'admin@example.com', password: 'Admin123!' });
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const { data } = await loginRequest(form);
      setSession(data);
      attachToken(data.token);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ display: 'grid', placeItems: 'center', minHeight: '100vh', background: '#111827' }}>
      <form
        onSubmit={handleSubmit}
        style={{
          width: '360px',
          padding: '2rem',
          borderRadius: '12px',
          background: '#fff',
          boxShadow: '0 20px 45px rgba(15,23,42,0.2)',
        }}
      >
        <h1 style={{ marginTop: 0 }}>MERN Funnel</h1>
        <p style={{ color: '#6b7280', marginTop: 0 }}>Sign in with the seeded admin user.</p>
        <label style={{ display: 'block', marginBottom: '1rem' }}>
          <span>Email</span>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            style={{ width: '100%', padding: '0.6rem', marginTop: '0.25rem' }}
          />
        </label>
        <label style={{ display: 'block', marginBottom: '1rem' }}>
          <span>Password</span>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            style={{ width: '100%', padding: '0.6rem', marginTop: '0.25rem' }}
          />
        </label>
        {error && <p style={{ color: '#dc2626' }}>{error}</p>}
        <button type="submit" disabled={isLoading} style={{ width: '100%', padding: '0.75rem', marginTop: '1rem' }}>
          {isLoading ? 'Signing in…' : 'Sign In'}
        </button>
      </form>
    </div>
  );
};

export default Login;
