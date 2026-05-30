import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.json({ message: 'Orders fetched successfully (placeholder)' });
});

export default router;
