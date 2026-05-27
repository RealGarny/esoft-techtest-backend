import { Request, Response } from 'express';
import { ControllerError, ControllerGuards } from '@/lib/controllerUtils';
import ServiceError from '@/lib/serviceError';
import UserService from '@/services/user/user.service';
import ms from 'ms';
import StatusCodes from '@/lib/consts/statusCodes';

class AuthController {
  public constructor(private userService: UserService) {}

  public async login(req: Request, res: Response) {
    try {
      const { user, token } = await this.userService.login(req.body);
      res
        .cookie('token', token.token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'strict',
          maxAge: ms(token.expiresIn as ms.StringValue),
        })
        .json(user);
    } catch (e) {
      if (!(e instanceof ServiceError)) {
        ControllerError.Unknown(res, e);
        return;
      }
      new ControllerError().message(e.message).exec(res);
    }
  }

  public async logout(_: Request, res: Response) {
    res.clearCookie('token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
    });
    res.json({ ok: true });
  }

  public async me(req: Request, res: Response) {
    if (!ControllerGuards.userJWTPayload(req, res)) return;

    try {
      const user = await this.userService.getUser(req.user.userId);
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

export default AuthController;
