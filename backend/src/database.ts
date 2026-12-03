// This file is responsible for setting up the connection to the PostgreSQL database using the 'pg' library.
// It exports a pool of connections that can be used throughout the application to interact with the database.
// Instead of creating a new connection for each database operation, we use a connection pool to manage multiple connections efficiently.
import { Pool } from 'pg';
import { env } from './config/env';

const pool = new Pool({
  host: env.db.host,
  port: env.db.port,
  database: env.db.database,
  user: env.db.user,
  password: env.db.password,
});

export default pool;
