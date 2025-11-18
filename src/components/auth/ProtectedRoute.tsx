import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { usePortal } from '@/contexts/PortalContext';

interface ProtectedRouteProps {
  children: ReactNode;
  requiredRole?: 'super_admin' | 'platform_admin' | 'customer_admin' | 'viewer';
}

export function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { isAuthenticated, user, isLoading } = useAuth();
  const { portalName, isAdminPortal, isCustomerPortal, isSuperAdminPortal } = usePortal();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Skip portal access checks for special routes
  const specialRoutes = ['login', 'unauthorized', '404'];
  const isSpecialRoute = specialRoutes.includes(portalName || '') || location.pathname === '/unauthorized';
  
  // Only perform portal access checks for actual portal routes
  if (user && portalName && !isSpecialRoute && (isSuperAdminPortal || isAdminPortal || isCustomerPortal)) {
    // For super admin portal - check if user has super admin role
    if (isSuperAdminPortal && user.role !== 'super_admin') {
      return <Navigate to="/unauthorized" replace />;
    }
    
    // For admin portal - check if user has platform admin role
    if (isAdminPortal && !['platform_admin', 'platform_user'].includes(user.role)) {
      return <Navigate to="/unauthorized" replace />;
    }
    
    // For customer portal - check if user has customer access
    if (isCustomerPortal && !['customer_admin', 'customer_user', 'viewer'].includes(user.role)) {
      return <Navigate to="/unauthorized" replace />;
    }
    
    // General portal access check - only apply if portal access is defined
    if (user.portalAccess && user.portalAccess.length > 0 && !user.portalAccess.includes(portalName)) {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  // Check role requirements
  if (requiredRole && user) {
    const roleHierarchy: Record<string, number> = {
      super_admin: 5,
      platform_admin: 4,
      platform_user: 3,
      customer_admin: 2,
      customer_user: 1,
      viewer: 1,
    };

    const userLevel = roleHierarchy[user.role] || 0;
    const requiredLevel = roleHierarchy[requiredRole] || 0;

    if (userLevel < requiredLevel) {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  return <>{children}</>;
}