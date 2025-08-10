import { Router } from 'express';
import { register, login, profile } from '../controllers/authController.js';
import { auth } from '../middleware/auth.js';
import { validate } from '../middleware/validation.js';
import { authValidators } from '../utils/validation.js';

const router = Router();

router.post('/register', authValidators.register, validate, register);
router.post('/login', authValidators.login, validate, login);
router.get('/profile', auth, profile);

export default router;
