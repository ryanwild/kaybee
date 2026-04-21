import { defineConfig } from 'drizzle-kit';

import {
  BACKEND_DEBUG,
  POSTGRES_DB,
  DB_HOST,
  DB_PORT,
  POSTGRES_PASSWORD,
  POSTGRES_USER,
} from '../shared/src/environment.ts'

export default defineConfig({
  out: './drizzle',
  schema: './src/db/schema.ts',
  dialect: 'postgresql',
  dbCredentials: {
    host: DB_HOST!,
    port: Number(DB_PORT!),
    database: POSTGRES_DB!,
    user: POSTGRES_USER!,
    password: POSTGRES_PASSWORD!,
    ssl: !BACKEND_DEBUG,
  },
})
