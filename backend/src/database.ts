// This file is responsible for setting up the connection to the PostgreSQL database using the 'pg' library.
// It exports a pool of connections that can be used throughout the application to interact with the database.
// Instead of creating a new connection for each database operation, we use a connection pool to manage multiple connections efficiently.
import { Pool } from 'pg';

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

export default pool;
