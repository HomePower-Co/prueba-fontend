import { User } from '../../entities/User';
import { IUserRepository } from '../../interfaces/repositories/IUserRepository';
import { API_CONFIG } from '../../shared/constants';
import { UserAdapter } from '../../adapters/UserAdapter';
import { ApiUserResponse } from '../api/ApiTypes';

export class UserRepository implements IUserRepository {
  async getUsers(): Promise<User[]> {
    try {
      const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.USERS}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const apiUsers: ApiUserResponse[] = await response.json();
      return UserAdapter.fromApiResponseList(apiUsers);
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  async getUserById(id: number): Promise<User> {
    try {
      const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.USER_BY_ID(id)}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const apiUser: ApiUserResponse = await response.json();
      return UserAdapter.fromApiResponse(apiUser);
    } catch (error) {
      console.error(`Error fetching user with id ${id}:`, error);
      throw error;
    }
  }
}
