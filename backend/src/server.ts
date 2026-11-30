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

  if (category) {
    const filteredFlashcards = flashcards.filter((flashcard) => flashcard.category === category);

    res.json(filteredFlashcards);
    return;
  }

  res.json(flashcards);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
