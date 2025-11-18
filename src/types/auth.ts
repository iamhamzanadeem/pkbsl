export interface User {
  id: string;
  email: string;
  name: string;
  role: 'super_admin' | 'platform_admin' | 'platform_user' | 'customer_admin' | 'customer_user' | 'viewer';
  customerId?: string;
  platformCompanyId?: string;
  portalAccess: string[];
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
  portal?: string;
}