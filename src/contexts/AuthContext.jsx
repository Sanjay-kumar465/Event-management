import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // Initialize auth state from localStorage
  useEffect(() => {
    const initializeAuth = () => {
      try {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          const userData = JSON.parse(storedUser);
          setUser(userData);
        }
      } catch (error) {
        console.error('Error initializing auth:', error);
        localStorage.removeItem('user');
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = (userData) => {
    try {
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      
      // Role-based redirect
      const dashboardPath = getRoleDashboardPath(userData.role);
      navigate(dashboardPath);
    } catch (error) {
      console.error('Error during login:', error);
      throw error;
    }
  };

  const logout = () => {
    try {
      setUser(null);
      localStorage.removeItem('user');
      navigate('/login');
    } catch (error) {
      console.error('Error during logout:', error);
    }
  };

  const getRoleDashboardPath = (role) => {
    switch (role?.toLowerCase()) {
      case 'admin':
        return '/dashboard/admin';
      case 'event organizer':
        return '/dashboard/organizer';
      case 'event manager':
        return '/dashboard/manager';
      default:
        return '/dashboard/user';
    }
  };

  const hasRole = (requiredRole) => {
    if (!user?.role) return false;
    return user.role.toLowerCase() === requiredRole.toLowerCase();
  };

  const hasAnyRole = (roles) => {
    if (!user?.role) return false;
    return roles.some(role => role.toLowerCase() === user.role.toLowerCase());
  };

  const isAuthenticated = () => {
    return !!user;
  };

  const value = {
    user,
    isLoading,
    isAuthenticated: isAuthenticated(),
    login,
    logout,
    hasRole,
    hasAnyRole,
    getRoleDashboardPath
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;