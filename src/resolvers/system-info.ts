import { databaseAvailable } from '../db/kaybee.ts'
import { APP_DEBUG } from '../lib/environment.ts'

export type SystemInfo = {
  uptimeInSeconds: number
  ready: boolean
}

const systemInfo = async (): Promise<SystemInfo> => {
  const uptimeInSeconds = APP_DEBUG ? Math.floor(process.uptime()) : 0
  return {
    uptimeInSeconds,
    ready: await databaseAvailable(),
  }
}

export default systemInfo
