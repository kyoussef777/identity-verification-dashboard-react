export interface User {
  id: string;
  email: string;
  name: string;
  roles: string[];
  avatar?: string;
  lastLogin?: Date;
}

export interface Permission {
  resource: string;
  action: 'read' | 'write' | 'delete' | 'admin';
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface SSOProvider {
  name: 'okta' | 'auth0' | 'google';
  displayName: string;
  color: string;
}