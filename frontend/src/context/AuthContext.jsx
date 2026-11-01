import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api.js';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!localStorage.getItem('amr_token')) { setLoading(false); return; }
    api.get('/auth/me').then(({ data }) => setUser(data.user))
      .catch(() => localStorage.removeItem('amr_token')).finally(() => setLoading(false));
  }, []);
  async function authenticate(endpoint, payload) {
    const { data } = await api.post(`/auth/${endpoint}`, payload);
    localStorage.setItem('amr_token', data.token);
    setUser(data.user);
  }
  function logout() { localStorage.removeItem('amr_token'); setUser(null); }
  return <AuthContext.Provider value={{ user, loading, login: (payload) => authenticate('login', payload), register: (payload) => authenticate('register', payload), logout }}>{children}</AuthContext.Provider>;
}
export function useAuth() { return useContext(AuthContext); }
