import { Router } from 'express';
import { listTasks, getTask, createTask, updateTask, deleteTask, taskStats, exportTasks } from '../controllers/taskController.js';
import { auth } from '../middleware/auth.js';
import { validate } from '../middleware/validation.js';
import { taskValidators } from '../utils/validation.js';

const router = Router();

router.use(auth);
router.get('/', taskValidators.list, validate, listTasks);
router.get('/stats', taskStats);
router.get('/export/:format', exportTasks);
router.post('/', taskValidators.create, validate, createTask);
router.get('/:id', taskValidators.idParam, validate, getTask);
router.put('/:id', taskValidators.update, validate, updateTask);
router.delete('/:id', taskValidators.idParam, validate, deleteTask);

export default router;
