import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { loginRequest, logoutRequest } from './auth.service';

type Usuario = {
  id: number;
  nome: string;
  email: string;
};

type AuthContextType = {
  isAuthenticated: boolean;
  user: Usuario | null;
  token: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => window.localStorage.getItem('token'));
  const [user, setUser] = useState<Usuario | null>(() => {
    const storedUser = window.localStorage.getItem('usuario');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const isAuthenticated = Boolean(token && user);

  const login = async (email: string, password: string) => {
    try {
      const data = await loginRequest({ email, password });
      window.localStorage.setItem('token', data.token);
      window.localStorage.setItem('usuario', JSON.stringify(data.usuario));
      setToken(data.token);
      setUser(data.usuario);
      return true;
    } catch {
      return false;
    }
  };

  const logout = async () => {
    try {
      await logoutRequest();
    } catch {
      // ignore request errors and clear local state
    }

    window.localStorage.removeItem('token');
    window.localStorage.removeItem('usuario');
    setToken(null);
    setUser(null);
  };

  useEffect(() => {
    if (token) {
      window.localStorage.setItem('token', token);
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      window.localStorage.setItem('usuario', JSON.stringify(user));
    }
  }, [user]);

  const value = useMemo(
    () => ({ isAuthenticated, user, token, login, logout }),
    [isAuthenticated, user, token]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}

export { AuthProvider, useAuth };
export type { Usuario };
