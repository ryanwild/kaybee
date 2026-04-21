const {
  NODE_ENV = 'development',

  AUTH_CORS_ORIGINS,
  AUTH_DEBUG,
  AUTH_JWT_EXPIRATION,
  AUTH_JWT_SECRET,
  AUTH_LOG_LEVEL,
  AUTH_HOST = '127.0.0.1',
  AUTH_PORT,

  BACKEND_CORS_ORIGINS,
  BACKEND_DEBUG = 'false',
  BACKEND_HOST = '127.0.0.1',
  BACKEND_PORT = '8080',

  POSTGRES_DB,
  DB_HOST,
  DB_PORT,
  POSTGRES_PASSWORD,
  POSTGRES_USER,
} = process.env

if (typeof AUTH_PORT !== 'string' || isNaN(parseInt(AUTH_PORT))) {
  throw new Error('AUTH_PORT must be a valid number')
}

if (typeof BACKEND_HOST !== 'string' || BACKEND_HOST.length === 0) {
  throw new Error('HOST must be a non-empty string')
}

if (typeof BACKEND_PORT !== 'string' || isNaN(parseInt(BACKEND_PORT))) {
  throw new Error('BACKEND_PORT must be a valid number')
}

if (typeof BACKEND_HOST !== 'string' || BACKEND_HOST.length === 0) {
  throw new Error('HOST must be a non-empty string')
}

if (typeof NODE_ENV !== 'string' || NODE_ENV.length === 0) {
  throw new Error('NODE_ENV must be a non-empty string')
}

if (POSTGRES_USER && POSTGRES_PASSWORD && POSTGRES_DB && DB_PORT && DB_HOST &&
  (typeof POSTGRES_USER !== 'string' || POSTGRES_USER.length === 0 ||
    typeof POSTGRES_PASSWORD !== 'string' || POSTGRES_PASSWORD.length === 0 ||
    typeof POSTGRES_DB !== 'string' || POSTGRES_DB.length === 0 ||
    typeof DB_PORT !== 'string' || isNaN(parseInt(DB_PORT))) ||
  typeof DB_HOST !== 'string' || DB_HOST.length === 0) {
  throw new Error('Database environment variables are invalid')
}

if (BACKEND_CORS_ORIGINS && (typeof BACKEND_CORS_ORIGINS !== 'string' || BACKEND_CORS_ORIGINS.length === 0)) {
  throw new Error('BACKEND_CORS_ORIGINS must be a non-empty string if provided')
}

const appDebug = BACKEND_DEBUG === 'true'
if (BACKEND_DEBUG && typeof BACKEND_DEBUG !== 'string' || (BACKEND_DEBUG.toLowerCase() !== 'true' && BACKEND_DEBUG.toLowerCase() !== 'false')) {
  throw new Error('BACKEND_DEBUG must be either "true" or "false" if provided')
}

export {
  AUTH_CORS_ORIGINS,
  AUTH_DEBUG,
  AUTH_JWT_EXPIRATION,
  AUTH_JWT_SECRET,
  AUTH_LOG_LEVEL,
  AUTH_HOST,
  AUTH_PORT,

  appDebug as BACKEND_DEBUG,
  BACKEND_CORS_ORIGINS,
  BACKEND_HOST,
  BACKEND_PORT,
  
  POSTGRES_DB,
  DB_HOST,
  DB_PORT,
  POSTGRES_PASSWORD,
  POSTGRES_USER,
  
  NODE_ENV,
}
