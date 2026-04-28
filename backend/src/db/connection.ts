import { drizzle } from "drizzle-orm/node-postgres";
import environment from "../../../shared/src/environment.ts";
import * as schema from "./schema.ts";

const { DB_NAME, DB_HOST, DB_PORT, DB_PASSWORD, DB_USER, BACKEND_DEBUG } =
  environment();

/*
The database URL follows this structure:

postgresql://alex:AbC123dEf@ep-cool-darkness-123456.us-east-2.aws.neon.tech/dbname
             └──┘ └───────┘ └─────────────────────────────────────────────┘ └────┘
              ʌ    ʌ          ʌ                                              ʌ
        role -│    │          │- hostname                                    │- database
                   │
                   │- password
*/
const databaseUrl = `postgresql://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_NAME}`;
const database = () =>
  drizzle({ connection: databaseUrl, logger: BACKEND_DEBUG, schema });

export { database, databaseUrl };
export default database;
