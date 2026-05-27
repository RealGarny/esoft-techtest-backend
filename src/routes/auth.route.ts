import { Router } from 'express';
import AuthController from '@/controllers/auth.controller';
import UserRepositoryPrisma from '@/repositories/user/user.repository.prisma';
import UserService from '@/services/user/user.service';
import { authMiddleware } from '@/middleware/auth.middleware';

const CURRENT_PATH = '/auth';

const authRoute = Router();

const userRepository = new UserRepositoryPrisma();
const userService = new UserService(userRepository);
const authController = new AuthController(userService);

authRoute.post(`${CURRENT_PATH}/login`, (req, res) =>
  authController.login(req, res)
);

authRoute.get(`${CURRENT_PATH}/logout`, (req, res) =>
  authController.logout(req, res)
);

authRoute.get(`${CURRENT_PATH}/me`, authMiddleware, (req, res) =>
  authController.me(req, res)
);

export default authRoute;
