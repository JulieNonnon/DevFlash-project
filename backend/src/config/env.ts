// This file is responsible for loading and validating environment variables from the .env file.
// It uses the dotenv package to load the variables and checks if all required variables are present.
// If any required variable is missing, it throws an error to prevent the application from starting with incomplete configuration.
import 'dotenv/config';

const requiredEnvVariables = ['DB_HOST', 'DB_PORT', 'DB_NAME', 'DB_USER', 'DB_PASSWORD'] as const;

for (const variable of requiredEnvVariables) {
  if (!process.env[variable]) {
    throw new Error(`La variable d'environnement ${variable} est manquante.`);
  }
}

const dbPort = Number(process.env.DB_PORT);

if (Number.isNaN(dbPort)) {
  throw new Error('DB_PORT doit être un nombre.');
}

export const env = {
  db: {
    host: process.env.DB_HOST,
    port: dbPort,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  },
};
