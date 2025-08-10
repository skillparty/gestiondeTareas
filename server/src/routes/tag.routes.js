import express from 'express';
import { createTag, listTags, updateTag, deleteTag } from '../services/tag.service.js';

export const router = express.Router();

router.get('/', async (req, res, next) => { try { res.json(await listTags(req.user.id)); } catch (e) { next(e); } });
router.post('/', async (req, res, next) => { try { res.status(201).json(await createTag(req.user.id, req.body)); } catch (e) { next(e); } });
router.put('/:id', async (req, res, next) => { try { res.json(await updateTag(req.user.id, req.params.id, req.body)); } catch (e) { next(e); } });
router.delete('/:id', async (req, res, next) => { try { await deleteTag(req.user.id, req.params.id); res.status(204).end(); } catch (e) { next(e); } });
