import { Router } from 'express';
import { listCategories, createCategory, updateCategory, deleteCategory } from '../controllers/categoryController.js';
import { auth } from '../middleware/auth.js';
import { validate } from '../middleware/validation.js';
import { categoryValidators } from '../utils/validation.js';

const router = Router();

router.use(auth);
router.get('/', listCategories);
router.post('/', categoryValidators.create, validate, createCategory);
router.put('/:id', categoryValidators.update, validate, updateCategory);
router.delete('/:id', categoryValidators.update, validate, deleteCategory);

export default router;
