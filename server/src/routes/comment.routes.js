import express from 'express';
import { addComment, listComments, deleteComment } from '../services/comment.service.js';

export const router = express.Router();

router.get('/task/:taskId', async (req, res, next) => { try { res.json(await listComments(req.user.id, req.params.taskId)); } catch (e) { next(e); } });
router.post('/', async (req, res, next) => { try { res.status(201).json(await addComment(req.user.id, req.body)); } catch (e) { next(e); } });
router.delete('/:id', async (req, res, next) => { try { await deleteComment(req.user.id, req.params.id); res.status(204).end(); } catch (e) { next(e); } });
