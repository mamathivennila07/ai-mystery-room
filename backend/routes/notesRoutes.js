import { Router } from 'express';
import mongoose from 'mongoose';
import Investigation from '../models/Investigation.js';
import InvestigationNote from '../models/InvestigationNote.js';
const router = Router({ mergeParams: true });
async function owned(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) { res.status(404).json({ message: 'Investigation not found.' }); return false; }
  const exists = await Investigation.exists({ _id: req.params.id, userId: req.userId });
  if (!exists) { res.status(404).json({ message: 'Investigation not found.' }); return false; }
  return true;
}
router.get('/', async (req, res, next) => { try { if (!await owned(req, res)) return; const notes = await InvestigationNote.find({ investigationId: req.params.id, userId: req.userId }).sort({ createdAt: 1 }).lean(); return res.json({ notes }); } catch (e) { return next(e); } });
router.post('/', async (req, res, next) => { try { if (!await owned(req, res)) return; const content = String(req.body.content || '').trim(); if (!content || content.length > 10000) return res.status(400).json({ message: 'Notes must contain 1 to 10,000 characters.' }); const note = await InvestigationNote.create({ userId: req.userId, investigationId: req.params.id, content }); return res.status(201).json({ note }); } catch (e) { return next(e); } });
router.put('/:noteId', async (req, res, next) => { try { if (!await owned(req, res)) return; const content = String(req.body.content || '').trim(); if (!content || content.length > 10000) return res.status(400).json({ message: 'Notes must contain 1 to 10,000 characters.' }); const note = await InvestigationNote.findOneAndUpdate({ _id: req.params.noteId, investigationId: req.params.id, userId: req.userId }, { content }, { new: true, runValidators: true }); if (!note) return res.status(404).json({ message: 'Note not found.' }); return res.json({ note }); } catch (e) { return next(e); } });
router.delete('/:noteId', async (req, res, next) => { try { if (!await owned(req, res)) return; const note = await InvestigationNote.findOneAndDelete({ _id: req.params.noteId, investigationId: req.params.id, userId: req.userId }); if (!note) return res.status(404).json({ message: 'Note not found.' }); return res.json({ message: 'Note deleted.' }); } catch (e) { return next(e); } });
export default router;
