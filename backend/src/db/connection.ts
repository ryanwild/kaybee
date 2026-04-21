import { drizzle } from "drizzle-orm/node-postgres"
import { POSTGRES_DB, DB_HOST, DB_PORT, POSTGRES_PASSWORD, POSTGRES_USER, BACKEND_DEBUG } from '../../../shared/src/environment.ts'

/*
The database URL follows this structure:

postgresql://alex:AbC123dEf@ep-cool-darkness-123456.us-east-2.aws.neon.tech/dbname
             └──┘ └───────┘ └─────────────────────────────────────────────┘ └────┘
              ʌ    ʌ          ʌ                                              ʌ
        role -│    │          │- hostname                                    │- database
                   │
                   │- password
*/
const databaseUrl = `postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@${DB_HOST}:${DB_PORT}/${POSTGRES_DB}`
const database = () => drizzle({ connection: databaseUrl, logger: BACKEND_DEBUG })

export { database, databaseUrl }
export default database
