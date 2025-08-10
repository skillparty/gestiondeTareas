import express from 'express';
import { register, login, me } from '../services/auth.service.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';

export const router = express.Router();

router.post('/register', async (req, res, next) => {
  try {
    const user = await register(req.body);
    res.status(201).json(user);
  } catch (e) { next(e); }
});

router.post('/login', async (req, res, next) => {
  try {
    const data = await login(req.body);
    res.json(data);
  } catch (e) { next(e); }
});

router.get('/me', authMiddleware, async (req, res, next) => {
  try {
    const data = await me(req.user.id);
    res.json(data);
  } catch (e) { next(e); }
});
