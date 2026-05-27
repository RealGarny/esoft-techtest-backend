import { User } from 'generated/prisma/client';
import jwt from 'jsonwebtoken';
import { appConfig } from '../..';

type UserJWTPayload = {
  userId: User['id'];
  login: User['login'];
};

export type WithUserJWT<T> = T & {
  user: UserJWTPayload;
};

class UserJWT {
  public static create(payload: UserJWTPayload) {
    return jwt.sign(payload, appConfig.jwtSecret, {
      expiresIn: appConfig.jwtExpiration,
    } as jwt.SignOptions);
  }
  public static verify(token: string): UserJWTPayload | undefined {
    try {
      return jwt.verify(token, appConfig.jwtSecret);
    } catch {
      return undefined;
    }
  }
}

export default UserJWT;
