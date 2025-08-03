import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { APP_CONFIG, API_ENDPOINTS, ERROR_MESSAGES } from '@shared/config';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  }) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuthState();
  }, []);

  const checkAuthState = async () => {
    try {
      const token = await AsyncStorage.getItem(APP_CONFIG.auth.tokenKey);
      const userData = await AsyncStorage.getItem(APP_CONFIG.auth.userDataKey);
      
      if (token && userData) {
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.error('Error checking auth state:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      // Mock API call - replace with actual API
      const response = await mockApiCall(API_ENDPOINTS.auth.login, {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });

      const { token, user: userData } = response;
      
      await AsyncStorage.setItem(APP_CONFIG.auth.tokenKey, token);
      await AsyncStorage.setItem(APP_CONFIG.auth.userDataKey, JSON.stringify(userData));
      
      setUser(userData);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.auth.loginFailed);
    }
  };

  const register = async (userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  }) => {
    try {
      // Mock API call - replace with actual API
      const response = await mockApiCall(API_ENDPOINTS.auth.register, {
        method: 'POST',
        body: JSON.stringify(userData),
      });

      const { token, user: newUser } = response;
      
      await AsyncStorage.setItem(APP_CONFIG.auth.tokenKey, token);
      await AsyncStorage.setItem(APP_CONFIG.auth.userDataKey, JSON.stringify(newUser));
      
      setUser(newUser);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.auth.registerFailed);
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem(APP_CONFIG.auth.tokenKey);
      await AsyncStorage.removeItem(APP_CONFIG.auth.userDataKey);
      setUser(null);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Mock API function - replace with actual API calls
async function mockApiCall(endpoint: string, options: any) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  if (endpoint === API_ENDPOINTS.auth.login) {
    const { email, password } = JSON.parse(options.body);
    if (email === 'demo@example.com' && password === 'password') {
      return {
        token: 'mock-jwt-token',
        user: {
          id: '1',
          email: 'demo@example.com',
          firstName: 'Demo',
          lastName: 'User',
          role: 'patient'
        }
      };
    }
    throw new Error('Invalid credentials');
  }
  
  if (endpoint === API_ENDPOINTS.auth.register) {
    const userData = JSON.parse(options.body);
    return {
      token: 'mock-jwt-token',
      user: {
        id: '2',
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        role: 'patient'
      }
    };
  }
  
  throw new Error('Endpoint not found');
}
