import { Category } from '../models/Category.js';

export const listCategories = async (req, res, next) => {
  try { res.json(await Category.list(req.user.id)); } catch (e) { next(e); }
};

export const createCategory = async (req, res, next) => {
  try { res.status(201).json(await Category.create({ ...req.body, user_id: req.user.id })); } catch (e) { next(e); }
};

export const updateCategory = async (req, res, next) => {
  try { res.json(await Category.update(req.params.id, req.user.id, req.body)); } catch (e) { next(e); }
};

export const deleteCategory = async (req, res, next) => {
  try { await Category.remove(req.params.id, req.user.id); res.status(204).end(); } catch (e) { next(e); }
};
