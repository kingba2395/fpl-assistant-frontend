import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

// Cognito signup flow:
// 1. POST /auth/signup  →  Cognito creates unverified user, sends verification email
// 2. User clicks email link  →  Cognito marks account as verified
// 3. User logs in via /login  →  receives JWT tokens

export default function Signup() {
  const { signup } = useAuth();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [done, setDone]         = useState(false);
  const [loading, setLoading]   = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signup(email, password);
      setDone(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div style={styles.page}>
        <div style={styles.card}>
          <h2 style={{ color: '#37003c', marginBottom: '1rem' }}>Check your email</h2>
          <p>
            We sent a verification link to <strong>{email}</strong>.
            Click it to activate your account, then <Link to="/login">sign in</Link>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>FPL Assistant</h1>
        <h2 style={styles.subtitle}>Create account</h2>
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
            placeholder="Password (8+ chars, upper + lower + digit)"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            minLength={8}
          />
          {error && <p style={styles.error}>{error}</p>}
          <button style={styles.button} type="submit" disabled={loading}>
            {loading ? 'Creating account…' : 'Sign up'}
          </button>
        </form>
        <p style={styles.footer}>Already have an account? <Link to="/login">Sign in</Link></p>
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
