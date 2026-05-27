import { User, UserStatus } from 'generated/prisma/client';
import { prisma } from '@/lib/prisma';
import {
  UserCreationInformation,
  UserGetWhereInformation,
  UserPatchInformation,
  UserRepository,
} from '@/repositories/user/user.repository.types';

class UserRepositoryPrisma implements UserRepository {
  public async getWhere(data: UserGetWhereInformation) {
    const res = await prisma.user.findFirst({ where: data });
    if (!res) return null;
    return res;
  }

  public async add(data: UserCreationInformation) {
    const result = prisma.user.create({ data });
    return result;
  }

  public async patch({ userId, data }: UserPatchInformation) {
    const result = await prisma.user.update({
      where: { id: userId },
      data,
    });
    return result ? true : false;
  }

  public async markAsdeleted(id: User['id']) {
    const result = await prisma.user.update({
      where: { id },
      data: { status: UserStatus.DELETED },
    });
    return result ? true : false;
  }

  public async delete(id: User['id']) {
    const result = await prisma.user.delete({
      where: { id },
    });
    return result ? true : false;
  }
}

export default UserRepositoryPrisma;
