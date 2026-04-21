import { databaseAvailable } from '../db/kaybee.ts'
import { BACKEND_DEBUG } from '../../../shared/src/environment.ts'

export type SystemInfo = {
  uptimeInSeconds: number
  ready: boolean
}

const systemInfo = async (): Promise<SystemInfo> => {
  const uptimeInSeconds = BACKEND_DEBUG ? Math.floor(process.uptime()) : 0
  const ready = await databaseAvailable()
  return {
    uptimeInSeconds,
    ready,
  }
}

export default systemInfo
