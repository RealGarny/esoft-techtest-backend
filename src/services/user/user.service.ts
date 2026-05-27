import bcrypt from 'bcryptjs';
import { User } from 'generated/prisma/client';
import ServiceError from '@/lib/serviceError';
import UserJWT from '@/lib/user/userJWT';
import { UserRepository } from '@/repositories/user/user.repository.types';
import { UserPublic, WithEmployeeRole } from '@/types/user';
import { LoginDto } from './user.service.types';

class UserService {
  public constructor(private userRepository: UserRepository) {}

  private userToPublic(user: WithEmployeeRole<User>): UserPublic {
    //потенциально опасная операция. если появятся проблемы с ссылочностью - нужно копировать user
    const result: UserPublic = {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      middleName: user.middleName,
      login: user.login,
      employee: user.employee,
    };
    return result;
  }

  private async tryToGetUser(userInformation: Partial<User>) {
    const user = await this.userRepository.getWhere(userInformation);
    if (!user)
      throw new ServiceError('Пользователь с таким логином не существует');
    return user;
  }

  public async getSubordinates(userId: User['id']) {
    return this.userRepository.subordinates(userId);
  }

  //TODO: перенести в отдельный сервис. пока не критично
  async login(dto: LoginDto): Promise<{
    token: { token: string; expiresIn: string };
    user: UserPublic;
  }> {
    const user = await this.tryToGetUser({ login: dto.login });

    const isValid = await bcrypt.compare(dto.password, user.passwordHash);

    if (!isValid) throw new ServiceError('Неверный пароль');

    const { token, expiresIn } = UserJWT.create({
      userId: user.id,
      login: user.login,
    });

    return { token: { token, expiresIn }, user: this.userToPublic(user) };
  }
  async getUser(userId: User['id']) {
    return this.userToPublic(await this.tryToGetUser({ id: userId }));
  }
}

export default UserService;
