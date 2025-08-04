import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authService } from '../services/auth';
import { userService } from '../services/user';
import { useDispatch } from 'react-redux';
import { setUserData } from '../store/userSlice';
import { Data } from '../types';
// import AsyncStorage from '@react-native-async-storage/async-storage';

interface AuthContextType {
  isAuthenticated: boolean;
  user: Data | null;
  login: (email: string, password: string) => void;
  logout: () => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>
  isLoading: boolean;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<Data | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useDispatch()

  useEffect(() => {
  const checkToken = async () => {
    const token = await AsyncStorage.getItem('authToken');
    if (token) {
      setIsAuthenticated(true);
      const userData: Data = await userService.getCurrentUser(token)
      dispatch(setUserData(userData.data))
      setUser(userData)
    } else {
      setIsAuthenticated(false);
    }
    setIsLoading(false);
  };
  checkToken();
}, []);

  const login = async (email: string, password: string) => {
  setIsLoading(true);
  const response = await authService.login(email, password);
  if (response.success && response.data.token) {
    await AsyncStorage.setItem('authToken', response.data.token);
    const userData = await userService.getCurrentUser(response.data.token);
    dispatch(setUserData(userData.data)); // Usar userData.data para consistencia
    setUser(userData);
    setIsAuthenticated(true);
  } else {
    throw new Error(response.message || 'Login fallido');
  }
  setIsLoading(false);
};
  const logout = async () => {
  await AsyncStorage.removeItem('authToken');
  setUser(null);
  setIsAuthenticated(false);
};

const register = async (name: string, email: string, password: string) => {
  setIsLoading(true);
  const response = await authService.register(name, email, password);
  if (response.success && response.data) {
    await login(email, password);
  } else {
    throw new Error(response.message || 'Registro fallido');
  }
  setIsLoading(false);
};

  const value = {
    isAuthenticated,
    user,
    login,
    logout,
    register,
    isLoading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
