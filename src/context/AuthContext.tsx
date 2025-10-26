import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthContextType } from '../types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session on app load
    const savedUser = localStorage.getItem('user');
    const savedUsers = localStorage.getItem('users');
    
    // Always ensure admin user exists
    const defaultUsers = [
      {
        id: '1',
        email: 'admin@gmail.com',
        name: 'Admin User',
        role: 'admin' as const,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];
    
    if (!savedUsers) {
      // Initialize with default admin user
      localStorage.setItem('users', JSON.stringify(defaultUsers));
    } else {
      // Check if admin user exists, if not add it
      const existingUsers = JSON.parse(savedUsers);
      const adminExists = existingUsers.some((u: User) => u.email === 'admin@gmail.com');
      if (!adminExists) {
        existingUsers.push(defaultUsers[0]);
        localStorage.setItem('users', JSON.stringify(existingUsers));
      }
    }
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);


  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    try {
      // Get fresh users from localStorage (in case DataInitializer added new ones)
      const storedUsers = localStorage.getItem('users');
      const currentUsers = storedUsers ? JSON.parse(storedUsers) : [];
      
      console.log('=== LOGIN DEBUG ===');
      console.log('Login attempt for:', email);
      console.log('Password provided:', password);
      console.log('Available users:', currentUsers.map((u: User) => ({ email: u.email, role: u.role })));
      
      // Check against stored users (admin users only)
      const foundUser = currentUsers.find((u: User) => u.email === email);
      let isValidPassword = false;
      
      if (foundUser) {
        console.log('Found user in stored users:', foundUser);
        // Admin user login
        if (email === 'admin@gmail.com') {
          isValidPassword = password === 'admin123';
          console.log('Admin login attempt, password valid:', isValidPassword);
          console.log('Expected password: admin123, Received:', password);
        } else {
          // For other admin users, check stored password
          const storedPassword = localStorage.getItem(`user_password_${email}`);
          if (storedPassword) {
            isValidPassword = password === storedPassword;
          } else {
            isValidPassword = password === 'password';
          }
          console.log('Other admin login attempt, password valid:', isValidPassword);
        }
      }
      
      console.log('Final result - foundUser:', foundUser, 'isValidPassword:', isValidPassword);
      console.log('=== END LOGIN DEBUG ===');
      
      if (foundUser && isValidPassword) {
        setUser(foundUser);
        localStorage.setItem('user', JSON.stringify(foundUser));
        setIsLoading(false);
        return true;
      }
      
      setIsLoading(false);
      return false;
    } catch (error) {
      console.error('Login error:', error);
      setIsLoading(false);
      return false;
    }
  };


  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const value: AuthContextType = {
    user,
    login,
    logout,
    isLoading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
