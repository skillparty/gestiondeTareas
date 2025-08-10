import express from 'express';
import { createTask, listTasks, updateTask, deleteTask, getStats, bulkStatus, exportTasks } from '../services/task.service.js';

export const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const tasks = await listTasks(req.user.id, req.query);
    res.json(tasks);
  } catch (e) { next(e); }
});

router.get('/stats', async (req, res, next) => {
  try {
    const stats = await getStats(req.user.id);
    res.json(stats);
  } catch (e) { next(e); }
});

router.post('/', async (req, res, next) => {
  try {
    const task = await createTask(req.user.id, req.body);
    res.status(201).json(task);
  } catch (e) { next(e); }
});

router.patch('/bulk/status', async (req, res, next) => {
  try {
    const result = await bulkStatus(req.user.id, req.body);
    res.json(result);
  } catch (e) { next(e); }
});

router.put('/:id', async (req, res, next) => {
  try {
    const task = await updateTask(req.user.id, parseInt(req.params.id), req.body);
    res.json(task);
  } catch (e) { next(e); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    await deleteTask(req.user.id, parseInt(req.params.id));
    res.status(204).end();
  } catch (e) { next(e); }
});

router.get('/export/:format', async (req, res, next) => {
  try {
    const { format } = req.params; // csv | pdf
    const file = await exportTasks(req.user.id, format, req.query);
    if (format === 'csv') {
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename="tasks.csv"');
      return res.send(file);
    } else if (format === 'pdf') {
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', 'attachment; filename="tasks.pdf"');
      file.pipe(res);
      file.end();
    } else {
      res.status(400).json({ error: 'Formato no soportado' });
    }
  } catch (e) { next(e); }
});
