import { defineConfig } from 'drizzle-kit';

import {
  APP_DEBUG,
  DB_DATABASE,
  DB_HOST,
  DB_PORT,
  DB_ROOT_PASSWORD,
  DB_USER,
} from './src/lib/environment.ts'

export default defineConfig({
  out: './drizzle',
  schema: './src/db/schema.ts',
  dialect: 'postgresql',
  dbCredentials: {
    host: DB_HOST!,
    port: Number(DB_PORT!),
    database: DB_DATABASE!,
    user: DB_USER!,
    password: DB_ROOT_PASSWORD!,
    ssl: !APP_DEBUG,
  },
})
