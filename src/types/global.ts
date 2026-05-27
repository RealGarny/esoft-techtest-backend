import UserJWT from '@/lib/user/userJWT';

declare global {
  // biome-ignore lint/style/noNamespace: <explanation>
  namespace Express {
    interface Request {
      user?: UserJWT;
    }
  }
}
