import { Router } from 'express';
import UserRepositoryPrisma from '@/repositories/user/user.repository.prisma';
import UserService from '@/services/user/user.service';
import { authMiddleware } from '@/middleware/auth.middleware';
import UsersContoller from '@/controllers/users.controller';

const CURRENT_PATH = '/users';

const usersRoute = Router();

// TODO: создать глобальные классы. сейчас есть бессмысленное задвоение.
const userRepository = new UserRepositoryPrisma();
const userService = new UserService(userRepository);
const usersController = new UsersContoller(userService);

usersRoute.get(`${CURRENT_PATH}/subordinates`, authMiddleware, (req, res) =>
  usersController.subordinates(req, res)
);

export default usersRoute;
