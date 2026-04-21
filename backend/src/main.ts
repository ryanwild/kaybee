import { startServer, shutdownServer } from './server.ts'
import { BACKEND_PORT, BACKEND_HOST, BACKEND_DEBUG } from '../../shared/src/environment.ts'

try {
  await startServer()
  console.info(`Server is running on http://${BACKEND_HOST}:${BACKEND_PORT}`)
} catch (err) {
  console.error('Error starting server:', err)
  await shutdownServer()
}

process.on('SIGTERM', async () => {
  console.log('SIGTERM signal received.')
  await shutdownServer()
})

process.on('SIGINT', async () => {
  console.log('SIGINT signal received.')
  await shutdownServer()
  process.exit(0)
})

process.on("uncaughtException", function (err) {
  console.error(err)
  process.exit(1)
})

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason)
  process.exit(1)
})

/*
  try {
    await shutdown()
    console.log('Server closed gracefully')
    process.exit(0)
  } catch (err) {
    console.error('Error during server shutdown', err)
    process.exit(1)
  }
*/

/*
process.on('SIGINT', () => {
  server.close()
  process.exit(0)
})
process.on('SIGTERM', () => {
  server.close((err) => {
    if (err) {
      console.error(err)
      process.exit(1)
    }
    process.exit(0)
  })
})
*/