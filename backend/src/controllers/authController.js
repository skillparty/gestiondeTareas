import { User } from '../models/User.js';
import { signToken } from '../config/jwt.js';

export const register = async (req, res, next) => {
  try {
    const { email, password, name } = req.body;
    const user = await User.create({ email, password, name });
    const token = signToken({ sub: user.id });
    res.status(201).json({ token, user: user.toJSON() });
  } catch (e) { next(e); }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findByEmail(email);
    if (!user || !(await user.comparePassword(password))) {
      const err = new Error('Invalid credentials'); err.status = 401; throw err;
    }
    const token = signToken({ sub: user.id });
    res.json({ token, user: user.toJSON() });
  } catch (e) { next(e); }
};

export const profile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    res.json(user ? user.toJSON() : null);
  } catch (e) { next(e); }
};
