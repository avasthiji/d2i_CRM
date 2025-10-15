import { apiService } from './api.service';
import { LoginRequest, LoginResponse, User } from '../types';

class AuthService {
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await apiService.post<LoginResponse>('/auth/login', credentials);
    return response.data!;
  }

  async register(data: any): Promise<User> {
    const response = await apiService.post<User>('/auth/register', data);
    return response.data!;
  }

  async logout(): Promise<void> {
    await apiService.post('/auth/logout');
  }

  async getProfile(): Promise<User> {
    const response = await apiService.get<User>('/auth/profile');
    return response.data!;
  }

  async refreshToken(refreshToken: string): Promise<{ token: string; refreshToken: string }> {
    const response = await apiService.post<{ token: string; refreshToken: string }>(
      '/auth/refresh',
      { refreshToken }
    );
    return response.data!;
  }

  async verifySSO(token: string): Promise<any> {
    const response = await apiService.post('/auth/sso-verify', { token });
    return response.data!;
  }
}

export const authService = new AuthService();

