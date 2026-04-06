import React, { createContext, useState, useEffect, useContext } from 'react';
import { login as loginAPI, signup as signupAPI, logout as logoutAPI } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on app start
  useEffect(() => {
    const savedUser = localStorage.getItem('skillforge_user');
    const token = localStorage.getItem('token');
    if (savedUser && token) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const res = await loginAPI({ email, password });
    const { user, token } = res.data;
    localStorage.setItem('token', token);
    localStorage.setItem('skillforge_user', JSON.stringify(user));
    setUser(user);
    return user;
  };

  const signup = async (username, email, password) => {
    const res = await signupAPI({ username, email, password });
    const { user, token } = res.data;
    localStorage.setItem('token', token);
    localStorage.setItem('skillforge_user', JSON.stringify(user));
    setUser(user);
    return user;
  };

  const logout = async () => {
    try { await logoutAPI(); } catch (e) {}
    localStorage.removeItem('token');
    localStorage.removeItem('skillforge_user');
    setUser(null);
  };

  const updateUser = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem('skillforge_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export default AuthContext;