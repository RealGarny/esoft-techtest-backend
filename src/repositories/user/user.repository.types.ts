import { UserPublic, WithEmployeeRole } from '@/types/user';
import { User } from 'generated/prisma/client';

type UserCreationInformation = Pick<
  User,
  'login' | 'passwordHash' | 'firstName' | 'lastName'
>;
type UserPatchableInformation = Pick<
  User,
  'firstName' | 'middleName' | 'passwordHash'
>;

type UserPatchInformation = {
  userId: User['id'];
  data: Partial<UserPatchableInformation>;
};

type UserGetWhereInformation = Partial<User>;

interface UserRepository {
  getWhere(
    data: UserGetWhereInformation
  ): Promise<WithEmployeeRole<User> | null>;
  add(data: UserCreationInformation): Promise<User>;
  patch(data: UserPatchInformation): Promise<boolean>;
  markAsdeleted(id: User['id']): Promise<boolean>;
  delete(id: User['id']): Promise<boolean>;
  subordinates(id: User['id']): Promise<{ subordinates: UserPublic[] }>;
}

export type {
  UserCreationInformation,
  UserGetWhereInformation,
  UserPatchInformation,
  UserRepository,
};
