import express from 'express';
import flashcardRoutes from './routes/flashcardRoutes';
import 'dotenv/config';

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

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
