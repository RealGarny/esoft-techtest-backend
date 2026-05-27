import { Request, Response } from 'express';
import { ControllerError } from '@/lib/controllerUtils';
import ServiceError from '@/lib/serviceError';
import UserService from '@/services/user/user.service';

class AuthController {
  public constructor(private userService: UserService) {}

  public async login(req: Request, res: Response) {
    try {
      const userData = await this.userService.login(req.body);
      res.json(userData);
    } catch (e) {
      if (!(e instanceof ServiceError)) {
        ControllerError.Unknown(res, e);
        return;
      }
      new ControllerError().message(e.message).exec(res);
    }
  }
}

export default AuthController;
