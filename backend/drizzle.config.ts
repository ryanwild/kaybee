import { defineConfig } from "drizzle-kit";
import environment from "../shared/src/environment.ts";

const { DB_USE_SSL, DB_NAME, DB_HOST, DB_PORT, DB_PASSWORD, DB_USER } =
  environment();

export default defineConfig({
  out: "./drizzle",
  schema: "./src/db/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    host: DB_HOST!,
    port: Number(DB_PORT!),
    database: DB_NAME!,
    user: DB_USER!,
    password: DB_PASSWORD!,
    ssl: DB_USE_SSL,
  },
});
