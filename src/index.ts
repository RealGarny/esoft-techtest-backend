import cors from 'cors';
import express from 'express';
import appRouter from './routes';

const createConfig = () => {
  const config = {};
  const addField = (res, entry) => {
    const [objectKey, envKey, defaultValue] = entry;
    const value = process.env[envKey] ?? defaultValue;
    if (!value) throw new Error(`Environment key "${envKey} was not found"`);
    res[objectKey] = value;
  };
  addField(config, ['jwtSecret', 'JWT_SECRET']);
  addField(config, ['jwtExpiration', 'JWT_EXPIRES_IN']);
  addField(config, ['port', 'PORT', 4000]);

  return config;
};

export const appConfig = createConfig();

const app = express();

app.use(
  cors({
    origin: 'http://localhost:3000',
    credentials: true,
  })
);
app.use(express.json());

app.use(appRouter);

app.listen(appConfig.port, () => {
  console.log(`Server is running on http://localhost:${appConfig.port}`);
});
