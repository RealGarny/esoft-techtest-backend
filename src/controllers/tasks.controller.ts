import { Request, Response } from 'express';
import { ControllerError, ControllerGuards } from '@/lib/controllerUtils';
import ServiceError from '@/lib/serviceError';
import TasksService from '@/services/tasks/tasks.service';

//TODO: рефакторинг
// много задвоений, можно сделать общую обёртку над методами
class TasksController {
  public constructor(private tasksService: TasksService) {}

  public async getVisibleTasks(req: Request, res: Response) {
    if (!ControllerGuards.userJWTPayload(req, res)) return;

    try {
      const result = await this.tasksService.getVisibleTasks(req.user.userId);
      res.json(result);
    } catch (e) {
      if (!(e instanceof ServiceError)) {
        ControllerError.Unknown(res, e);
        return;
      }
      new ControllerError(e).exec(res);
    }
  }

  public async updateTask(req: Request, res: Response) {
    if (!ControllerGuards.userJWTPayload(req, res)) return;
    if (!req.params.id || typeof req.params.id !== 'string') {
      throw ControllerError.Unknown(res, {});
    }
    try {
      const result = await this.tasksService.updateTask(
        Number(req.params.id),
        req.body,
        req.user.userId
      );
      res.json(result);
    } catch (e) {
      console.log(e);
      if (!(e instanceof ServiceError)) {
        ControllerError.Unknown(res, e);
        return;
      }
      new ControllerError(e).exec(res);
    }
  }

  public async createTask(req: Request, res: Response) {
    if (!ControllerGuards.userJWTPayload(req, res)) return;

    try {
      const result = await this.tasksService.createTask(
        req.body,
        req.user.userId
      );
      res.json(result);
    } catch (e) {
      if (!(e instanceof ServiceError)) {
        ControllerError.Unknown(res, e);
        return;
      }
      new ControllerError(e).exec(res);
    }
  }
}

export default TasksController;
