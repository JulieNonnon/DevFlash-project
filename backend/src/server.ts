import express from 'express';
import flashcardRoutes from './routes/flashcardRoutes';
import 'dotenv/config';
import pool from './database';

const app = express();

console.log('DB_HOST :', process.env.DB_HOST);
console.log('DB_NAME :', process.env.DB_NAME);

const PORT = process.env.PORT || 3000;

// middleware enables the server to parse incoming JSON requests and send them to the body of the request handler as a JavaScript object, allowing the server to easily access and manipulate the data sent by the client
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({
    message: 'Server is running ✌️🙂.',
  });
});

// the server will use the flashcardRoutes for any requests that start with /api/flashcards, allowing the server to handle requests related to flashcards in a modular and organized way
app.use('/api/flashcards', flashcardRoutes);

// test the pool connection to the PostgreSQL database by executing a simple query to retrieve the current time from the server, and log the result or any errors to the console
pool
  .query('SELECT NOW()')
  .then((result) => {
    console.log('Connexion PostgreSQL réussie !');
    console.log('Heure du serveur PostgreSQL :', result.rows[0].now);
  })
  .catch((error) => {
    console.error('Erreur de connexion PostgreSQL :', error);
  });

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
