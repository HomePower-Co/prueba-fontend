import { User } from '../entities/User';

export class SearchUsersUseCase {
  execute(users: User[], searchTerm: string): User[] {
    if (!searchTerm.trim()) {
      return users;
    }

    const normalizedSearchTerm = searchTerm.toLowerCase().trim();
    
    return users.filter(user => 
      user.name.toLowerCase().includes(normalizedSearchTerm) ||
      user.email.toLowerCase().includes(normalizedSearchTerm) ||
      user.username.toLowerCase().includes(normalizedSearchTerm)
    );
  }
}
