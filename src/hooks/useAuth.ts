import { useState, useEffect, createContext, useContext } from 'react';
import type { User, AuthState } from '../types/auth';

// This simulates what a real JWT token might contain
interface DecodedToken {
  userId: string;
  email: string;
  name: string;
  roles: string[];
  exp: number;
}

// Create a context for sharing auth state across components
export const AuthContext = createContext<{
  authState: AuthState;
  login: (provider: string) => Promise<void>;
  logout: () => void;
} | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Custom hook for auth logic
export const useAuthLogic = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    loading: true,
    error: null,
  });

  // Check if user is already logged in when app starts
  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      try {
        // In a real app, you'd validate the token with your backend
        const decoded = JSON.parse(atob(token.split('.')[1])) as DecodedToken;
        
        // Check if token is expired
        if (decoded.exp * 1000 > Date.now()) {
          const user: User = {
            id: decoded.userId,
            email: decoded.email,
            name: decoded.name,
            roles: decoded.roles,
          };
          
          setAuthState({
            user,
            isAuthenticated: true,
            loading: false,
            error: null,
          });
        } else {
          // Token expired
          localStorage.removeItem('auth_token');
          setAuthState(prev => ({ ...prev, loading: false }));
        }
      } catch {
        // Invalid token
        localStorage.removeItem('auth_token');
        setAuthState(prev => ({ ...prev, loading: false }));
      }
    } else {
      setAuthState(prev => ({ ...prev, loading: false }));
    }
  }, []);

  const login = async (provider: string): Promise<void> => {
    setAuthState(prev => ({ ...prev, loading: true, error: null }));
    
    try {
      // Simulate SSO authentication delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Simulate different user types based on provider
      const mockUsers = {
        'okta': {
          id: 'user_okta_123',
          email: 'admin@company.com',
          name: 'Platform Admin',
          roles: ['platform-admin'],
        },
        'auth0': {
          id: 'user_auth0_456',
          email: 'dev@company.com',
          name: 'Senior Developer',
          roles: ['developer'],
        },
        'google': {
          id: 'user_google_789',
          email: 'analyst@company.com',
          name: 'Security Analyst',
          roles: ['viewer'],
        },
      };

      const user = mockUsers[provider as keyof typeof mockUsers] || mockUsers.google;
      
      // Create a mock JWT token
      const token = createMockJWT(user);
      localStorage.setItem('auth_token', token);
      
      setAuthState({
        user,
        isAuthenticated: true,
        loading: false,
        error: null,
      });
    } catch {
      setAuthState(prev => ({
        ...prev,
        loading: false,
        error: 'Authentication failed',
      }));
    }
  };

  const logout = () => {
    localStorage.removeItem('auth_token');
    setAuthState({
      user: null,
      isAuthenticated: false,
      loading: false,
      error: null,
    });
  };

  return { authState, login, logout };
};

// Helper function to create a mock JWT
const createMockJWT = (user: User): string => {
  const header = { alg: 'HS256', typ: 'JWT' };
  const payload: DecodedToken = {
    userId: user.id,
    email: user.email,
    name: user.name,
    roles: user.roles,
    exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24), // 24 hours
  };

  // In a real app, this would be properly signed by your auth server
  return `${btoa(JSON.stringify(header))}.${btoa(JSON.stringify(payload))}.mock_signature`;
};