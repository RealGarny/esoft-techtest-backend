import cors from 'cors';
import express from 'express';
import appRouter from './routes';
import cookieParser from 'cookie-parser';
import createAppConfig from './lib/createAppConfig';

export const appConfig = createAppConfig();

const app = express();

app.use(
  cors({
    origin: 'http://localhost:3000',
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

app.use(appRouter);

app.listen(appConfig.port, () => {
  console.log(`Server is running on http://localhost:${appConfig.port}`);
});
