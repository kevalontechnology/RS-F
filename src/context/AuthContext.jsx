import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/auth.service';

const AuthContext = createContext(null);

const DEFAULT_ADMIN = {
  id: 'USR-001',
  name: 'Admin Manager',
  email: 'admin@ravisales.com',
  role: 'admin',
  token: 'mock-admin-token'
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('ravi_sales_user');
      if (saved && saved !== 'undefined' && saved !== 'null') {
        const parsed = JSON.parse(saved);
        if (parsed) return parsed;
      }
    } catch (e) {
      console.warn('Failed to parse saved user from localStorage:', e);
    }
    return null;
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('ravi_sales_user', JSON.stringify(user));
        localStorage.setItem('ravi_sales_token', user.token || 'mock-token');
      } else {
        localStorage.removeItem('ravi_sales_user');
        localStorage.removeItem('ravi_sales_token');
      }
    } catch (e) {
      console.warn('Failed to write user to localStorage:', e);
    }
  }, [user]);

  const login = async (credentials) => {
    setLoading(true);
    try {
      const res = await authService.login(credentials);
      setUser(res.user);
      return res;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  // Instant Quick-Role Switcher for testing/demoing all 3 role perspectives
  const switchRole = (newRole) => {
    let mockUser = {
      id: 'USR-001',
      name: 'System Admin',
      email: 'admin@ravisales.com',
      role: 'admin',
      token: 'mock-token-admin'
    };

    if (newRole === 'salesman') {
      mockUser = {
        id: 'SM-001',
        name: 'Rahul Sharma',
        email: 'rahul.salesman@ravisales.com',
        role: 'salesman',
        token: 'mock-token-salesman'
      };
    } else if (newRole === 'shopkeeper') {
      mockUser = {
        id: 'CUST-001',
        name: 'Patel Store Owner',
        email: 'patelstore@gmail.com',
        role: 'shopkeeper',
        token: 'mock-token-shopkeeper'
      };
    }

    setUser(mockUser);
  };

  const currentRole = user?.role ? String(user.role).toLowerCase() : '';

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      role: currentRole,
      login,
      logout,
      switchRole,
      loading
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
