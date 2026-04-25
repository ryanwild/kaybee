import * as v from "valibot";

const EnvironmentSchema = v.object({
  AUTH_JWT_EXPIRATION: v.number(),
  AUTH_JWT_SECRET: v.string(),
  AUTH_LOG_LEVEL: v.string(),
  DB_HOST: v.string(),
  DB_NAME: v.string(),
  DB_PASSWORD: v.string(),
  DB_PORT: v.number(),
  DB_USER: v.string(),
  NODE_ENV: v.string(),
});

type Environment = v.InferOutput<typeof EnvironmentSchema>;

const environment = (): Environment | null => {
  const {
    AUTH_JWT_EXPIRATION,
    AUTH_JWT_SECRET,
    AUTH_LOG_LEVEL,
    DB_HOST,
    DB_NAME,
    DB_PASSWORD,
    DB_PORT,
    DB_USER,
    NODE_ENV,
  } = process.env;

  try {
    const env = v.parse(EnvironmentSchema, {
      AUTH_JWT_EXPIRATION,
      AUTH_JWT_SECRET,
      AUTH_LOG_LEVEL,
      DB_HOST,
      DB_NAME,
      DB_PASSWORD,
      DB_PORT,
      DB_USER,
      NODE_ENV,
    });

    return env;
  } catch (err) {
    console.error(err);
  }
  return null;
};

export default environment;
