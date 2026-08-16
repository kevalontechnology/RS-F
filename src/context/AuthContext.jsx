import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/auth.service';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('ravi_sales_user');
    return saved ? JSON.parse(saved) : {
      id: 'USR-001',
      name: 'Admin Manager',
      email: 'admin@ravisales.com',
      role: 'admin',
      token: 'mock-admin-token'
    };
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('ravi_sales_user', JSON.stringify(user));
      localStorage.setItem('ravi_sales_token', user.token || 'mock-token');
    } else {
      localStorage.removeItem('ravi_sales_user');
      localStorage.removeItem('ravi_sales_token');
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
        name: 'Rajesh Kumar',
        email: 'rajesh@ravisales.com',
        role: 'salesman',
        token: 'mock-token-salesman'
      };
    } else if (newRole === 'shopkeeper') {
      mockUser = {
        id: 'CUST-001',
        name: 'Ramesh Patel (Patel Store)',
        email: 'patelstore@gmail.com',
        role: 'shopkeeper',
        token: 'mock-token-shopkeeper'
      };
    }

    setUser(mockUser);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      role: user?.role || 'admin',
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
