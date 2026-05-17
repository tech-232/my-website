import { useAuthStore } from '@/store';
import { useRouter } from 'next/navigation';

export const useAuth = () => {
  const router = useRouter();
  const { user, token, isAuthenticated, setUser, setToken, logout } = useAuthStore();

  const login = async (email: string, password: string) => {
    try {
      const { authService } = await import('@/services/api');
      const response = await authService.login(email, password);
      setUser(response.data.user);
      setToken(response.data.token);
      localStorage.setItem('authToken', response.data.token);
      return response.data;
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  const register = async (data: any) => {
    try {
      const { authService } = await import('@/services/api');
      const response = await authService.register(data);
      return response.data;
    } catch (error) {
      console.error('Registration failed:', error);
      throw error;
    }
  };

  const signOut = async () => {
    try {
      const { authService } = await import('@/services/api');
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      logout();
      localStorage.removeItem('authToken');
      router.push('/login');
    }
  };

  return { user, token, isAuthenticated, login, register, logout: signOut };
};
