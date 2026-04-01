import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>FPL Assistant</h1>
        <h2 style={styles.subtitle}>Sign in</h2>
        <form onSubmit={handleSubmit}>
          <input
            style={styles.input}
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          {error && <p style={styles.error}>{error}</p>}
          <button style={styles.button} type="submit" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
        <p style={styles.footer}>No account? <Link to="/signup">Sign up</Link></p>
      </div>
    </div>
  );
}

const styles = {
  page:     { display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' },
  card:     { background: '#fff', padding: '2rem', borderRadius: '12px', width: '100%', maxWidth: '400px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' },
  title:    { color: '#37003c', textAlign: 'center', marginBottom: '0.25rem' },
  subtitle: { textAlign: 'center', fontWeight: 'normal', color: '#555', marginBottom: '1.5rem' },
  input:    { display: 'block', width: '100%', padding: '0.75rem', marginBottom: '1rem', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem' },
  button:   { width: '100%', padding: '0.75rem', background: '#37003c', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '1rem', cursor: 'pointer' },
  error:    { color: '#c00', fontSize: '0.9rem', marginBottom: '0.75rem' },
  footer:   { textAlign: 'center', marginTop: '1rem', fontSize: '0.9rem' },
};
