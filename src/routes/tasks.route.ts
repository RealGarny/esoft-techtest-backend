import { Router } from 'express';
import TasksController from '@/controllers/tasks.controller';
import { authMiddleware } from '@/middleware/auth.middleware';
import EmployeeRepositoryPrisma from '@/repositories/employee/employee.repository';
import TasksRepositoryPrisma from '@/repositories/tasks/tasks.repository.prisma';
import TasksService from '@/services/tasks/tasks.service';

const CURRENT_PATH = '/tasks';

const tasksRepository = new TasksRepositoryPrisma();
const employeeRepository = new EmployeeRepositoryPrisma();

const tasksService = new TasksService(tasksRepository, employeeRepository);
const tasksController = new TasksController(tasksService);

const tasksRoute = Router();

tasksRoute.get(`${CURRENT_PATH}`, authMiddleware, (req, res) =>
  tasksController.getVisibleTasks(req, res)
);
tasksRoute.post(`${CURRENT_PATH}`, authMiddleware, (req, res) =>
  tasksController.createTask(req, res)
);
tasksRoute.patch(`${CURRENT_PATH}/:id`, authMiddleware, (req, res) =>
  tasksController.updateTask(req, res)
);

export default tasksRoute;
