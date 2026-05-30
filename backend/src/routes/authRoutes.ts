import { Router } from 'express';

const router = Router();

router.post('/register', (req, res) => {
  res.status(201).json({ message: 'User registered successfully (placeholder)' });
});

router.post('/login', (req, res) => {
  res.status(200).json({ token: 'dummy_token' });
});

export default router;
