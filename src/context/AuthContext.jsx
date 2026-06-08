import React, { createContext, useState, useContext, useEffect } from 'react';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is stored in localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Mock login - accepts any email/password
      const mockUser = {
        id: '1',
        name: email.split('@')[0],
        email: email,
        role: 'student'
      };
      
      // For demo - if email contains 'instructor', set role as instructor
      if (email.includes('instructor')) {
        mockUser.role = 'instructor';
      }
      if (email.includes('admin')) {
        mockUser.role = 'admin';
      }
      
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
      toast.success(`Welcome ${mockUser.name}!`);
      return { success: true, user: mockUser };
    } catch (error) {
      toast.error('Login failed');
      return { success: false };
    }
  };

  const register = async (userData) => {
    try {
      const mockUser = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        role: userData.role || 'student'
      };
      
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
      toast.success('Registration successful!');
      return { success: true, user: mockUser };
    } catch (error) {
      toast.error('Registration failed');
      return { success: false };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    toast.success('Logged out successfully');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};