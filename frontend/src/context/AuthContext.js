import { createContext, useContext, useEffect, useState } from 'react';
import { me } from '../services/authService.js';

const AuthContext = createContext(null);

export function AuthProvider ({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { setLoading(false); return; }
    me().then(u => setUser(u)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  function login (token, user) {
    localStorage.setItem('token', token);
    setUser(user);
  }
  function logout () {
    localStorage.removeItem('token');
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, setUser, login, logout, loading }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
