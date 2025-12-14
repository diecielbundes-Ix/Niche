import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  signIn: (email: string) => void;
  signUp: (email: string) => void;
  signOut: () => void;
  completeOnboarding: (data: Partial<User>) => void;
  becomeCreator: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking local storage for session
    const storedUser = localStorage.getItem('neon_ink_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const saveUser = (userData: User | null) => {
    setUser(userData);
    if (userData) {
      localStorage.setItem('neon_ink_user', JSON.stringify(userData));
    } else {
      localStorage.removeItem('neon_ink_user');
    }
  };

  const signIn = (email: string) => {
    // Mock login - in a real app this would verify credentials
    // For demo, we just restore a mock user or create a basic one if not found
    const mockUser: User = {
      id: 'user_main', // Fixed ID to match mock data in constants
      email,
      name: 'Returning User',
      handle: '@user',
      isCreator: false,
      onboardingComplete: true,
      avatar: `https://api.dicebear.com/7.x/shapes/svg?seed=${email}`
    };
    saveUser(mockUser);
  };

  const signUp = (email: string) => {
    // Mock signup
    const newUser: User = {
      id: 'user_' + Math.random().toString(36).substr(2, 9),
      email,
      isCreator: false,
      onboardingComplete: false,
      avatar: `https://api.dicebear.com/7.x/shapes/svg?seed=${email}`
    };
    saveUser(newUser);
  };

  const signOut = () => {
    saveUser(null);
  };

  const completeOnboarding = (data: Partial<User>) => {
    if (!user) return;
    const updatedUser = { ...user, ...data, onboardingComplete: true };
    saveUser(updatedUser);
  };

  const becomeCreator = () => {
    if (!user) return;
    const updatedUser = { ...user, isCreator: true };
    saveUser(updatedUser);
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signUp, signOut, completeOnboarding, becomeCreator, loading }}>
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