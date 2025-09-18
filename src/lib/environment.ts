const {
  NODE_ENV = 'development',

  APP_CORS_ORIGINS,
  APP_DEBUG = 'false',
  APP_HOST = '127.0.0.1',
  APP_PORT = '8080',

  DB_DATABASE,
  DB_HOST,
  DB_PORT,
  DB_ROOT_PASSWORD,
  DB_USER,
} = process.env

if (typeof APP_PORT !== 'string' || isNaN(parseInt(APP_PORT))) {
  throw new Error('APP_PORT must be a valid number')
}

if (typeof APP_HOST !== 'string' || APP_HOST.length === 0) {
  throw new Error('HOST must be a non-empty string')
}

if (typeof NODE_ENV !== 'string' || NODE_ENV.length === 0) {
  throw new Error('NODE_ENV must be a non-empty string')
}

if (DB_USER && DB_ROOT_PASSWORD && DB_DATABASE && DB_PORT && DB_HOST &&
  (typeof DB_USER !== 'string' || DB_USER.length === 0 ||
    typeof DB_ROOT_PASSWORD !== 'string' || DB_ROOT_PASSWORD.length === 0 ||
    typeof DB_DATABASE !== 'string' || DB_DATABASE.length === 0 ||
    typeof DB_PORT !== 'string' || isNaN(parseInt(DB_PORT))) ||
  typeof DB_HOST !== 'string' || DB_HOST.length === 0) {
  throw new Error('Database environment variables are invalid')
}

if (APP_CORS_ORIGINS && (typeof APP_CORS_ORIGINS !== 'string' || APP_CORS_ORIGINS.length === 0)) {
  throw new Error('APP_CORS_ORIGINS must be a non-empty string if provided')
}

const appDebug = APP_DEBUG === 'true'
if (APP_DEBUG && typeof APP_DEBUG !== 'string' || (APP_DEBUG.toLowerCase() !== 'true' && APP_DEBUG.toLowerCase() !== 'false')) {
  throw new Error('APP_DEBUG must be either "true" or "false" if provided')
}

export {
  APP_CORS_ORIGINS,
  APP_HOST,
  APP_PORT,
  appDebug as APP_DEBUG,
  DB_DATABASE,
  DB_HOST,
  DB_PORT,
  DB_ROOT_PASSWORD,
  DB_USER,
  NODE_ENV,
}
