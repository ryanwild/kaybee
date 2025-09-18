import { drizzle } from "drizzle-orm/node-postgres"
import { DB_DATABASE, DB_HOST, DB_PORT, DB_ROOT_PASSWORD, DB_USER, APP_DEBUG } from '../lib/environment.ts'

/*
The database URL follows this structure:

postgresql://alex:AbC123dEf@ep-cool-darkness-123456.us-east-2.aws.neon.tech/dbname
             └──┘ └───────┘ └─────────────────────────────────────────────┘ └────┘
              ʌ    ʌ          ʌ                                              ʌ
        role -│    │          │- hostname                                    │- database
                   │
                   │- password
*/
const databaseUrl = `postgresql://${DB_USER}:${DB_ROOT_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_DATABASE}`
const database = () => drizzle({ connection: databaseUrl, logger: APP_DEBUG })

export { database, databaseUrl }
export default database
