import { apiService } from './api.service';
import { User, PaginationParams, ApiResponse } from '../types';

class UserService {
  async getUsers(params?: PaginationParams): Promise<ApiResponse<User[]>> {
    return await apiService.get<User[]>('/users', params);
  }

  async getUserById(id: string): Promise<User> {
    const response = await apiService.get<User>(`/users/${id}`);
    return response.data!;
  }

  async createUser(data: any): Promise<User> {
    const response = await apiService.post<User>('/users', data);
    return response.data!;
  }

  async updateUser(id: string, data: any): Promise<User> {
    const response = await apiService.put<User>(`/users/${id}`, data);
    return response.data!;
  }

  async deleteUser(id: string): Promise<void> {
    await apiService.delete(`/users/${id}`);
  }

  async getProfile(): Promise<User> {
    const response = await apiService.get<User>('/users/profile');
    return response.data!;
  }

  async updateProfile(data: any): Promise<User> {
    const response = await apiService.put<User>('/users/profile', data);
    return response.data!;
  }

  async changePassword(data: { currentPassword: string; newPassword: string; confirmPassword: string }): Promise<void> {
    await apiService.post('/users/change-password', data);
  }
}

export const userService = new UserService();

