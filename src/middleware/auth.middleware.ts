import { NextFunction, Request, Response } from 'express';
import { ControllerError } from '@/lib/controllerUtils';
import UserJWT from '@/lib/user/userJWT';

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    new ControllerError().message('Требуется авторизация').exec(res);
    return;
  }

  const token = authHeader.slice(7);
  const payload = UserJWT.verify(token);
  if (!payload) {
    new ControllerError().message('Недействительный токен').exec(res);
    return;
  }
  req.user = payload;
  next();
};
