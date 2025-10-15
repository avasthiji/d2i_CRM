import { ReactNode } from 'react';
import { useAuth } from '../../hooks/useAuth';

interface RoleGuardProps {
  children: ReactNode;
  roles: string[];
  fallback?: ReactNode;
}

export const RoleGuard = ({ children, roles, fallback = null }: RoleGuardProps) => {
  const { hasRole } = useAuth();

  if (!hasRole(roles)) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
};

