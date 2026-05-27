import { Request, Response } from 'express';
import { ControllerError, ControllerGuards } from '@/lib/controllerUtils';
import ServiceError from '@/lib/serviceError';
import UserService from '@/services/user/user.service';
import StatusCodes from '@/lib/consts/statusCodes';

class UsersContoller {
  public constructor(private userService: UserService) {}

  public async subordinates(req: Request, res: Response) {
    if (!ControllerGuards.userJWTPayload(req, res)) return;

    try {
      const user = await this.userService.getSubordinates(req.user.userId);
      res.json(user);
    } catch (e) {
      if (!(e instanceof ServiceError)) {
        ControllerError.Unknown(res, e);
        return;
      }
      new ControllerError()
        .status(StatusCodes.NotFound)
        .message(e.message)
        .exec(res);
    }
  }
}

export default UsersContoller;
