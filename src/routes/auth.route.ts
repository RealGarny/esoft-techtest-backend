import { Router } from 'express';
import AuthController from '@/controllers/auth.controller';
import UserRepositoryPrisma from '@/repositories/user/user.repository.prisma';
import UserService from '@/services/user/user.service';

const CURRENT_PATH = '/auth';

const authRoute = Router();

const userRepository = new UserRepositoryPrisma();
const userService = new UserService(userRepository);
const authController = new AuthController(userService);

authRoute.post(`${CURRENT_PATH}/login`, (req, res) =>
  authController.login(req, res)
);

export default authRoute;
