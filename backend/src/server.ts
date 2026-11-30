import express from 'express';
import { flashcards } from './data/flashcards';

const app = express();

const PORT = process.env.PORT || 3000;

// middleware enables the server to parse incoming JSON requests and send them to the body of the request handler as a JavaScript object, allowing the server to easily access and manipulate the data sent by the client
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({
    message: 'Server is running ✌️🙂.',
  });
});

app.get('/api/flashcards', (req, res) => {
  const category = req.query.category;

  const limit = typeof req.query.limit === 'string' ? Number(req.query.limit) : undefined;

  let result = flashcards;

  if (typeof category === 'string') {
    result = result.filter((flashcard) => flashcard.category === category);
  }

  if (limit !== undefined) {
    result = result.slice(0, limit);
  }

  res.json(result);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
