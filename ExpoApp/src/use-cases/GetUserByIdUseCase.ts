import { User } from '../entities/User';
import { IUserRepository } from '../interfaces/repositories/IUserRepository';

export class GetUserByIdUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(id: number): Promise<User> {
    return this.userRepository.getUserById(id);
  }
}
