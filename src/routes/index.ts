import { Router } from 'express';
import authRoute from './auth.route';
import tasksRoute from './tasks.route';

const appRouter = Router();

appRouter.use(authRoute);
appRouter.use(tasksRoute);

export default appRouter;
