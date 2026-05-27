import { Router } from 'express';
import authRoute from './auth.route';
import tasksRoute from './tasks.route';
import usersRoute from './user.route';

const appRouter = Router();

appRouter.use(authRoute);
appRouter.use(tasksRoute);
appRouter.use(usersRoute);

export default appRouter;
