'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { User, UserRole } from '@/app/_lib/types';
import { allUsers } from '@/app/_lib/dummy-data';

// ===================================
// AUTH CONTEXT TYPE
// ===================================

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, name: string, password: string, role: UserRole) => Promise<void>;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  updateUser: (updates: Partial<User>) => void;
}

// ===================================
// CREATE CONTEXT
// ===================================

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// ===================================
// AUTH PROVIDER COMPONENT
// ===================================

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const loadUser = () => {
      try {
        const storedUser = localStorage.getItem('auth_user');
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser);
        }
      } catch (error) {
        console.error('Failed to load user from localStorage:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadUser();
  }, []);

  // Save user to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('auth_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('auth_user');
    }
  }, [user]);

  /**
   * Login function
   */
  const login = useCallback(async (email: string, password: string) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Find user in dummy data
    const foundUser = allUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());

    if (!foundUser) {
      throw new Error('Invalid email or password');
    }

    // In a real app, you'd verify the password here
    // For demo purposes, we'll just accept any password

    setUser(foundUser);
  }, []);

  /**
   * Register function
   */
  const register = useCallback(
    async (email: string, name: string, password: string, role: UserRole) => {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 800));

      // Check if user already exists
      const existingUser = allUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (existingUser) {
        throw new Error('User with this email already exists');
      }

      // Create new user
      const newUser: User = {
        id: `user-${Date.now()}`,
        email,
        name,
        role,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
        createdAt: new Date().toISOString(),
        brandProfile:
          role === 'brand'
            ? {
                businessName: name,
                category: 'lifestyle',
                verified: false,
                rating: 0,
                totalCampaigns: 0,
              }
            : undefined,
        creatorProfile:
          role === 'creator'
            ? {
                bio: '',
                niche: ['lifestyle'],
                location: '',
                portfolio: [],
                socialAccounts: [],
                pricing: [],
                rating: 0,
                completedCampaigns: 0,
                responseRate: 0,
                averageResponseTime: 'N/A',
              }
            : undefined,
      };

      // Add to dummy data (for session persistence)
      allUsers.push(newUser);

      setUser(newUser);
    },
    []
  );

  /**
   * Logout function
   */
  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('auth_user');
  }, []);

  /**
   * Switch role function (for demo purposes)
   */
  const switchRole = useCallback(
    (role: UserRole) => {
      if (!user) return;

      const updatedUser: User = {
        ...user,
        role,
        brandProfile:
          role === 'brand'
            ? user.brandProfile || {
                businessName: user.name,
                category: 'lifestyle',
                verified: false,
                rating: 0,
                totalCampaigns: 0,
              }
            : undefined,
        creatorProfile:
          role === 'creator'
            ? user.creatorProfile || {
                bio: '',
                niche: ['lifestyle'],
                location: '',
                portfolio: [],
                socialAccounts: [],
                pricing: [],
                rating: 0,
                completedCampaigns: 0,
                responseRate: 0,
                averageResponseTime: 'N/A',
              }
            : undefined,
      };

      setUser(updatedUser);
    },
    [user]
  );

  /**
   * Update user function
   */
  const updateUser = useCallback(
    (updates: Partial<User>) => {
      if (!user) return;

      const updatedUser = {
        ...user,
        ...updates,
      };

      setUser(updatedUser);
    },
    [user]
  );

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    switchRole,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// ===================================
// HOOK TO USE AUTH CONTEXT
// ===================================

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// ===================================
// HOOK FOR PROTECTED ROUTES
// ===================================

export function useRequireAuth(requiredRole?: UserRole) {
  const { user, isLoading, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      // Redirect to login
      window.location.href = '/auth/login';
    }

    if (!isLoading && isAuthenticated && requiredRole && user?.role !== requiredRole) {
      // Redirect to appropriate dashboard
      const dashboardPath = user?.role === 'brand' ? '/brand/dashboard' : '/creator/dashboard';
      window.location.href = dashboardPath;
    }
  }, [isLoading, isAuthenticated, user, requiredRole]);

  return { user, isLoading, isAuthenticated };
}
