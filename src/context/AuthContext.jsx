import { createContext, useContext, useState } from 'react';
import { api } from '../services/api.js';

const AuthContext = createContext(null);
const USER_KEY = 'mockroom.user';
const TOKEN_KEY = 'mockroom.token';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(USER_KEY));
    } catch {
      return null;
    }
  });

  const login = async (email, password) => {
    const signedIn = await api.login(email, password);
    localStorage.setItem(USER_KEY, JSON.stringify(signedIn));
    setUser(signedIn);
    return signedIn;
  };

  const register = async (name, email, password) => {
    const created = await api.register(name, email, password);
    localStorage.setItem(USER_KEY, JSON.stringify(created));
    setUser(created);
    return created;
  };

  const logout = () => {
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
