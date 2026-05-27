import { NextFunction, Request, Response } from 'express';
import { ControllerError } from '@/lib/controllerUtils';
import UserJWT from '@/lib/user/userJWT';

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token = req.cookies.token;
  if (!token) {
    new ControllerError().message('Требуется авторизация').exec(res);
    return;
  }
  const payload = UserJWT.verify(token);
  if (!payload) {
    new ControllerError().message('Недействительный токен').exec(res);
    return;
  }
  req.user = payload;
  next();
};
