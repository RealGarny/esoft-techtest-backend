import { Employee, User } from 'generated/prisma/client';

type WithEmployeeRole<T> = T & {
  employee: {
    role: Employee['role'];
  } | null;
};

type UserPublic = WithEmployeeRole<
  Omit<User, 'passwordHash' | 'createdAt' | 'updatedAt' | 'status'>
>;

export type { UserPublic, WithEmployeeRole };
