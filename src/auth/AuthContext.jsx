import React, { createContext, useContext, useState, useCallback } from 'react';
import axiosInstance from '../api/axiosInstance';

const TOKEN_KEY = 'jwt';

const AuthContext = createContext(null);

const setAuthHeader = (token) => {
  if (token) {
    axiosInstance.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete axiosInstance.defaults.headers.common.Authorization;
  }
};

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => {
    const stored = localStorage.getItem(TOKEN_KEY);
    setAuthHeader(stored);
    return stored;
  });

  const login = useCallback((newToken) => {
    localStorage.setItem(TOKEN_KEY, newToken);
    setAuthHeader(newToken);
    setToken(newToken);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setAuthHeader(null);
    setToken(null);
  }, []);

  return (
    <AuthContext.Provider value={{ token, isAuthenticated: !!token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
