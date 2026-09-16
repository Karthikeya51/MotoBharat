import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole } from '../types';
import { authService } from '../services/authService';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  role: UserRole | 'guest';
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<User>;
  register: (data: { name: string; email: string; password: string; phone: string; city: string; bike: string }) => Promise<User>;
  logout: () => Promise<void>;
  switchRole: (role: UserRole | 'guest') => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const refreshUser = async () => {
    try {
      const current = await authService.getCurrentUser();
      setUser(current);
    } catch {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const login = async (email: string, pass: string): Promise<User> => {
    const loggedIn = await authService.login(email, pass);
    setUser(loggedIn);
    return loggedIn;
  };

  const register = async (data: { name: string; email: string; password: string; phone: string; city: string; bike: string }): Promise<User> => {
    const newUser = await authService.register(data);
    setUser(newUser);
    return newUser;
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
  };

  const switchRole = async (targetRole: UserRole | 'guest') => {
    const switched = await authService.switchUser(targetRole);
    setUser(switched);
  };

  const role: UserRole | 'guest' = user ? user.role : 'guest';
  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        role,
        isLoading,
        login,
        register,
        logout,
        switchRole,
        refreshUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
