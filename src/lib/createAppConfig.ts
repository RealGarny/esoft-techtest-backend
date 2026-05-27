type ConfigEntry<T extends Record<string, unknown>, K extends keyof T> = [
  K,
  string,
  T[K]?,
];
type AppConfig = {
  jwtSecret: string;
  jwtExpiration: string;
  port: number;
};

const createAppConfig = (): AppConfig => {
  const config = {} as AppConfig;

  const addField = <K extends keyof AppConfig>(
    entry: ConfigEntry<AppConfig, K>
  ) => {
    const [objectKey, envKey, defaultValue] = entry;
    const value = process.env[envKey] ?? defaultValue;
    if (!value) throw new Error(`Environment key "${envKey}" was not found`);
    config[objectKey] = value as AppConfig[K];
  };

  addField(['jwtSecret', 'JWT_SECRET']);
  addField(['jwtExpiration', 'JWT_EXPIRES_IN']);
  addField(['port', 'PORT', 4000]);

  return config;
};
export default createAppConfig;
