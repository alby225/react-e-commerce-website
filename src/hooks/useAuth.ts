import { useState } from 'react';
import { UserCredentials, SignUpData, User, AuthState } from '../types';

// Demo user for testing
const DEMO_USER = {
  email: 'test@example.com',
  password: 'password123'
};

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false
  });

  const login = async (credentials: UserCredentials) => {
    // Demo authentication - replace with your actual API call
    if (credentials.email === DEMO_USER.email && 
        credentials.password === DEMO_USER.password) {
      const user: User = {
        id: 1,
        name: 'Test User',
        email: DEMO_USER.email,
        createdAt: new Date()
      };
      setAuthState({ user, isAuthenticated: true });
      return true;
    }
    throw new Error('Invalid credentials');
  };

  const signup = async (data: SignUpData) => {
    // Demo signup - replace with your actual API call
    if (data.password !== data.confirmPassword) {
      throw new Error('Passwords do not match');
    }
    // Add validation for email format, password strength, etc.
    return true;
  };

  const logout = () => {
    setAuthState({ user: null, isAuthenticated: false });
  };

  return {
    ...authState,
    login,
    signup,
    logout
  };
};