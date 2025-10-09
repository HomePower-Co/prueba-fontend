import { User } from '../entities/User';
import { IUserRepository } from '../interfaces/repositories/IUserRepository';

export class GetUsersUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(): Promise<User[]> {
    return this.userRepository.getUsers();
  }
}
