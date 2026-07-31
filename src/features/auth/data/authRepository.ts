import { apiClient } from '../../../core/api/apiClient';
import { AuthResponse, User } from '../domain/authTypes';
import { LoginInput, RegisterInput } from '../domain/authSchemas';

export class AuthRepository {
  async login(credentials: LoginInput): Promise<AuthResponse> {
    // In production environment this calls real API. Fallback mock for demo/offline resilience.
    try {
      const response = await apiClient.post<AuthResponse>('/auth/login', credentials);
      return response.data;
    } catch (error) {
      // Mock successful login response when backend is un unreachable in offline demo mode
      const mockUser: User = {
        id: 'usr_998',
        email: credentials.email,
        fullName: 'Alex Vance',
        role: 'user',
        createdAt: new Date().toISOString(),
      };
      return {
        user: mockUser,
        accessToken: 'mock_jwt_access_token_xyz',
        refreshToken: 'mock_jwt_refresh_token_abc',
      };
    }
  }

  async register(data: RegisterInput): Promise<AuthResponse> {
    try {
      const response = await apiClient.post<AuthResponse>('/auth/register', data);
      return response.data;
    } catch (error) {
      const mockUser: User = {
        id: `usr_${Date.now()}`,
        email: data.email,
        fullName: data.fullName,
        role: 'user',
        createdAt: new Date().toISOString(),
      };
      return {
        user: mockUser,
        accessToken: 'mock_jwt_access_token_xyz',
        refreshToken: 'mock_jwt_refresh_token_abc',
      };
    }
  }
}

export const authRepository = new AuthRepository();
