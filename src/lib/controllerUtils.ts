import { Request, Response } from 'express';
import StatusCodes from './consts/statusCodes';
import ServiceError from './serviceError';
import { WithUserJWT } from './user/userJWT';

class ControllerGuards {
  public static userJWTPayload(
    req: Request,
    res: Response
  ): req is WithUserJWT<Request> {
    if (!req.user) {
      res.status(StatusCodes.Internal).json({ message: 'req.user не указан' });
      return false;
    }

    return true;
  }
}

class ControllerError {
  private _statusCode: StatusCodes = StatusCodes.Unauthorized;
  private _message: string = 'no reson given';

  public constructor(data?: ServiceError) {
    if (!data) return;
    this._message = data.message;
  }

  public static Unknown(res: Response, e: unknown) {
    res
      .status(500)
      .json({ message: 'unknown error', payload: JSON.stringify(e) });
  }

  public status(newStatus: StatusCodes) {
    this._statusCode = newStatus;
    return this;
  }
  public message(newMessage: string) {
    this._message = newMessage;
    return this;
  }
  public exec(res: Response) {
    res.status(this._statusCode).json({ message: this._message });
  }
}

export { ControllerError, ControllerGuards };
