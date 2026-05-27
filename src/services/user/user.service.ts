import bcrypt from 'bcryptjs';
import { User } from 'generated/prisma/client';
import ServiceError from '@/lib/serviceError';
import UserJWT from '@/lib/user/userJWT';
import { UserRepository } from '@/repositories/user/user.repository.types';
import { UserPublic } from '@/types/user';
import { LoginDto } from './user.service.types';

class UserService {
  public constructor(private userRepository: UserRepository) {}

  private userToPublic(user: User): UserPublic {
    //потенциально опасная операция. если появятся проблемы с ссылочностью - нужно копировать user
    return {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      middleName: user.middleName,
      login: user.login,
    };
  }

  //TODO: перенести в отдельный сервис. пока не критично
  async login(dto: LoginDto): Promise<{ token: string; user: UserPublic }> {
    const user = await this.userRepository.getWhere({ login: dto.login });
    if (!user)
      throw new ServiceError('Пользователь с таким логином не существует');

    const isValid = await bcrypt.compare(dto.password, user.passwordHash);

    if (!isValid) throw new ServiceError('Неверный пароль');

    const token = UserJWT.create({ userId: user.id, login: user.login });

    return { token, user: this.userToPublic(user) };
  }
}

export default UserService;
