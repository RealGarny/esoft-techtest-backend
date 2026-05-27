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
    const expiresIn = appConfig.jwtExpiration;
    const token = jwt.sign(payload, appConfig.jwtSecret, {
      expiresIn,
    } as jwt.SignOptions);

    return { token, expiresIn };
  }
  public static verify(token: string): UserJWTPayload | undefined {
    try {
      return jwt.verify(token, appConfig.jwtSecret) as
        | UserJWTPayload
        | undefined;
    } catch {
      return undefined;
    }
  }
}

export default UserJWT;
