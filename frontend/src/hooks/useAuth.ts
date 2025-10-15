import { useAuthStore } from '../store/authStore';
import { authService } from '../services/auth.service';
import { LoginRequest } from '../types';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export const useAuth = () => {
  const { user, isAuthenticated, setAuth, clearAuth } = useAuthStore();
  const navigate = useNavigate();

  const login = async (credentials: LoginRequest) => {
    try {
      const response = await authService.login(credentials);
      setAuth(response.user as any, response.token, response.refreshToken);
      toast.success('Login successful!');
      navigate('/dashboard');
    } catch (error: any) {
      const message = error.response?.data?.message || 'Login failed';
      toast.error(message);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
      clearAuth();
      toast.success('Logged out successfully');
      navigate('/login');
    } catch (error: any) {
      clearAuth();
      navigate('/login');
    }
  };

  const hasRole = (roles: string[]) => {
    return user ? roles.includes(user.role) : false;
  };

  return {
    user,
    isAuthenticated,
    login,
    logout,
    hasRole,
  };
};

