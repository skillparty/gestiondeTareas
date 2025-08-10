import express from 'express';
import { createCategory, listCategories, updateCategory, deleteCategory } from '../services/category.service.js';

export const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const cats = await listCategories(req.user.id);
    res.json(cats);
  } catch (e) { next(e); }
});

router.post('/', async (req, res, next) => {
  try {
    const cat = await createCategory(req.user.id, req.body);
    res.status(201).json(cat);
  } catch (e) { next(e); }
});

router.put('/:id', async (req, res, next) => {
  try {
    const cat = await updateCategory(req.user.id, parseInt(req.params.id), req.body);
    res.json(cat);
  } catch (e) { next(e); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    await deleteCategory(req.user.id, parseInt(req.params.id));
    res.status(204).end();
  } catch (e) { next(e); }
});
