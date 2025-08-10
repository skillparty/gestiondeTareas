import { Task } from '../models/Task.js';
import PDFDocument from 'pdfkit';
import { Parser } from 'json2csv';

export const listTasks = async (req, res, next) => {
  try { res.json(await Task.list(req.user.id, req.query)); } catch (e) { next(e); }
};

export const getTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task || task.user_id !== req.user.id) { const err = new Error('Not found'); err.status = 404; throw err; }
    res.json(task);
  } catch (e) { next(e); }
};

export const createTask = async (req, res, next) => {
  try { res.status(201).json(await Task.create({ ...req.body, user_id: req.user.id })); } catch (e) { next(e); }
};

export const updateTask = async (req, res, next) => {
  try { res.json(await Task.update(req.params.id, req.user.id, req.body)); } catch (e) { next(e); }
};

export const deleteTask = async (req, res, next) => {
  try { await Task.remove(req.params.id, req.user.id); res.status(204).end(); } catch (e) { next(e); }
};

export const taskStats = async (req, res, next) => {
  try { res.json(await Task.stats(req.user.id)); } catch (e) { next(e); }
};

export const exportTasks = async (req, res, next) => {
  try {
    const tasks = await Task.list(req.user.id, req.query);
    const { format } = req.params; // csv | pdf
    if (format === 'csv') {
      const parser = new Parser();
      const csv = parser.parse(tasks);
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename="tasks.csv"');
      return res.send(csv);
    }
    if (format === 'pdf') {
      const doc = new PDFDocument();
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', 'attachment; filename="tasks.pdf"');
      doc.pipe(res);
      doc.fontSize(18).text('Tasks Export', { underline: true });
      doc.moveDown();
      tasks.forEach(t => {
        doc.fontSize(12).text(`${t.title} [${t.status}] (${t.priority})`);
        if (t.description) doc.fontSize(10).text(t.description, { indent: 10 });
        if (t.due_date) doc.fontSize(10).text(`Due: ${t.due_date}`, { indent: 10 });
        doc.moveDown(0.5);
      });
      doc.end();
      return;
    }
    return res.status(400).json({ message: 'Unsupported format' });
  } catch (e) { next(e); }
};
