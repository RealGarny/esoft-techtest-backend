import { User } from 'generated/prisma/client';

type UserPublic = Omit<
  User,
  'passwordHash' | 'createdAt' | 'updatedAt' | 'status'
>;

export type { UserPublic };
