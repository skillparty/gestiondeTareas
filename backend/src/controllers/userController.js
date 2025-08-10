import { User } from '../models/User.js';

export const getProfile = async (req, res, next) => {
  try { const user = await User.findById(req.user.id); res.json(user ? user.toJSON() : null); } catch (e) { next(e); }
};
