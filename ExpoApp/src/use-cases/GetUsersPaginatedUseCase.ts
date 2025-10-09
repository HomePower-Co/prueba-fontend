import { User } from '../entities/User';
import { IUserRepository } from '../interfaces/repositories/IUserRepository';

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginatedUsersResult {
  users: User[];
  hasMore: boolean;
  totalCount: number;
}

export class GetUsersPaginatedUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(params: PaginationParams): Promise<PaginatedUsersResult> {
    const { page, limit } = params;
    
    // Para simular paginación, obtenemos todos los usuarios y los paginamos localmente
    const allUsers = await this.userRepository.getUsers();
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;  
    
    const users = allUsers.slice(startIndex, endIndex);
    const hasMore = endIndex < allUsers.length;
    
    
    return {
      users,
      hasMore,
      totalCount: allUsers.length,
    };
  }
}
