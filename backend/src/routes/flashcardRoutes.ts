import { Router } from 'express';
import { flashcards } from '../data/flashcards';

const router = Router();

router.get('/', (req, res) => {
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

export default router;
