'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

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
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in on app load
    const checkAuth = () => {
      try {
        const userData = localStorage.getItem('user');
        const token = localStorage.getItem('token');
        
        console.log('🔍 AuthContext - Checking stored data:');
        console.log('   User data:', userData ? 'Found' : 'Not found');
        console.log('   Token:', token ? token.substring(0, 20) + '...' : 'Not found');
        console.log('   Token length:', token ? token.length : 0);
        console.log('   Token parts:', token ? token.split('.').length : 0);
        
        if (userData && token) {
          setUser(JSON.parse(userData));
        }
      } catch (error) {
        console.error('Error checking auth:', error);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email, password) => {
    try {
      // The actual API call is handled in the login page
      // This function is just for updating the context state
      const userData = localStorage.getItem('user');
      const token = localStorage.getItem('token');
      
      console.log('🔍 AuthContext login - Checking stored data:');
      console.log('   User data:', userData ? 'Found' : 'Not found');
      console.log('   Token:', token ? token.substring(0, 20) + '...' : 'Not found');
      
      if (userData && token) {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        return { success: true, user: parsedUser };
      } else {
        return { success: false, error: 'No user data found' };
      }
    } catch (error) {
      console.error('AuthContext login error:', error);
      return { success: false, error: error.message };
    }
  };

  const signup = async (name, email, password) => {
    try {
      // The actual API call is handled in the signup page
      // This function is just for updating the context state
      const userData = localStorage.getItem('user');
      const token = localStorage.getItem('token');
      
      console.log('🔍 AuthContext signup - Checking stored data:');
      console.log('   User data:', userData ? 'Found' : 'Not found');
      console.log('   Token:', token ? token.substring(0, 20) + '...' : 'Not found');
      
      if (userData && token) {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        return { success: true, user: parsedUser };
      } else {
        return { success: false, error: 'No user data found' };
      }
    } catch (error) {
      console.error('AuthContext signup error:', error);
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('chatHistory');
    setUser(null);
    router.push('/login');
  };

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
