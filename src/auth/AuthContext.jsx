import { createContext, useContext, useState, useCallback } from 'react';

// Auth state is stored in React Context and persisted to localStorage.
// Components access it via the useAuth() hook — no prop drilling needed.

const AuthContext = createContext(null);

const TOKEN_KEY = 'fpl_id_token';
const REFRESH_KEY = 'fpl_refresh_token';

export function AuthProvider({ children }) {
  // Initialise from localStorage so auth survives page refreshes
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));

  const login = useCallback(async (email, password) => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Login failed');

    // Store Cognito JWT tokens — idToken is sent as Bearer on all API calls
    localStorage.setItem(TOKEN_KEY, data.idToken);
    localStorage.setItem(REFRESH_KEY, data.refreshToken);
    setToken(data.idToken);
  }, []);

  const signup = useCallback(async (email, password) => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Signup failed');
    // After signup, user must verify their email before they can log in (Cognito handles this)
    return data;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_KEY);
    setToken(null);
  }, []);

  return (
    <AuthContext.Provider value={{ token, login, signup, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
