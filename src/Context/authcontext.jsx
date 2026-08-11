import React, { createContext, useState, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Mock login function
  const login = (userData) => {
    setUser(userData);
    // Redirect back to the page they were on, or to the homepage
    const origin = location.state?.from?.pathname || '/';
    navigate(origin, { replace: true });
  };

  const logout = () => {
    setUser(null);
    navigate('/'); // Navigate to home on logout
  };

  const value = { user, login, logout, isAuthenticated: !!user };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    return {
      user: null,
      login: () => {},
      logout: () => {},
      isAuthenticated: false,
    };
  }

  return context;
};