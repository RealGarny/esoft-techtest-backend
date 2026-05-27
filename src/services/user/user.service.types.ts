import { User } from 'generated/prisma/client';

type LoginDto = {
  login: User['login'];
  password: string;
};

export type { LoginDto };
