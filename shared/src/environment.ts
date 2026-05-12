import * as v from "valibot";

const EnvironmentSchema = v.object({
  AUTH_JWT_EXPIRATION_MINUTES: v.pipe(v.string(), v.toNumber()),
  AUTH_JWT_SECRET: v.string(),
  AUTH_LOG_LEVEL: v.string(),
  BACKEND_DEBUG: v.pipe(v.string(), v.toBoolean()),
  BACKEND_LOG_LEVEL: v.string(),
  DB_HOST: v.string(),
  DB_NAME: v.string(),
  DB_PASSWORD: v.string(),
  DB_PORT: v.pipe(v.string(), v.toNumber()),
  DB_USER: v.string(),
  DB_USE_SSL: v.pipe(v.string(), v.toBoolean()),
  DOMAIN: v.string(),
  NODE_ENV: v.string(),
});

export type Environment = v.InferOutput<typeof EnvironmentSchema>;

const environment = (): Environment => {
  const env = v.parse(EnvironmentSchema, process.env);
  return env;
};

export default environment;
