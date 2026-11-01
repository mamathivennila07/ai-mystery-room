import Investigation from '../models/Investigation.js';
import UserAnswer from '../models/UserAnswer.js';
import InvestigationNote from '../models/InvestigationNote.js';
import mongoose from 'mongoose';
import { generateMystery } from '../services/mysteryGenerator.js';
import { renderCaseImages } from '../services/storageService.js';

function publicCase(item) { const raw = item.toObject ? item.toObject() : item; delete raw.solution; return raw; }
function validId(id) { return mongoose.isValidObjectId(id); }
export async function generate(req, res, next) {
  try {
    const scenario = String(req.body.scenario || '').trim();
    const difficulty = String(req.body.difficulty || '').toLowerCase();
    if (scenario.length < 20 || scenario.length > 4000) return res.status(400).json({ message: 'Scenario must be between 20 and 4,000 characters.' });
    if (!['easy', 'medium', 'hard'].includes(difficulty)) return res.status(400).json({ message: 'Choose easy, medium, or hard difficulty.' });
    const title = String(req.body.caseTitle || '').trim().slice(0, 100);
    const location = String(req.body.location || '').trim().slice(0, 120);
    const data = await generateMystery({ scenario, difficulty, caseTitle: title, location });
    if (title) data.caseTitle = title;
    if (location) data.location = location;
    await renderCaseImages(data);
    const investigation = await Investigation.create({ userId: req.userId, ...data, scenario, difficulty });
    return res.status(201).json({ investigation: publicCase(investigation) });
  } catch (error) { return next(error); }
}
export async function list(req, res, next) {
  try {
    const investigations = await Investigation.find({ userId: req.userId }).sort({ updatedAt: -1 }).lean();
    const answers = await UserAnswer.find({ userId: req.userId }).select('investigationId isCorrect score').lean();
    const answerMap = new Map(answers.map((answer) => [String(answer.investigationId), { isCorrect: answer.isCorrect, score: answer.score }]));
    return res.json({ investigations: investigations.map((item) => ({ ...item, result: answerMap.get(String(item._id)) || null })) });
  } catch (error) { return next(error); }
}
export async function getOne(req, res, next) {
  try { if (!validId(req.params.id)) return res.status(404).json({ message: 'Investigation not found.' });
    const item = await Investigation.findOne({ _id: req.params.id, userId: req.userId });
    if (!item) return res.status(404).json({ message: 'Investigation not found.' });
    return res.json({ investigation: publicCase(item) });
  } catch (error) { return next(error); }
}
export async function remove(req, res, next) {
  try { if (!validId(req.params.id)) return res.status(404).json({ message: 'Investigation not found.' });
    const item = await Investigation.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!item) return res.status(404).json({ message: 'Investigation not found.' });
    await Promise.all([UserAnswer.deleteOne({ investigationId: item._id, userId: req.userId }), InvestigationNote.deleteMany({ investigationId: item._id, userId: req.userId })]);
    return res.json({ message: 'Investigation deleted.' });
  } catch (error) { return next(error); }
}
export async function submitAnswer(req, res, next) {
  try { if (!validId(req.params.id)) return res.status(404).json({ message: 'Investigation not found.' });
    const item = await Investigation.findOne({ _id: req.params.id, userId: req.userId }).select('+solution');
    if (!item) return res.status(404).json({ message: 'Investigation not found.' });
    const selected = String(req.body.selectedSuspectId || '');
    if (!item.suspects.some((suspect) => suspect.suspectId === selected)) return res.status(400).json({ message: 'Select a suspect from this investigation.' });
    if (item.status === 'completed' || await UserAnswer.exists({ investigationId: item._id })) return res.status(409).json({ message: 'An answer has already been submitted for this investigation.' });
    const isCorrect = selected === item.solution.culpritId;
    const answer = await UserAnswer.create({ userId: req.userId, investigationId: item._id, selectedSuspectId: selected, actualSuspectId: item.solution.culpritId, isCorrect, score: isCorrect ? 100 : 0 });
    item.status = 'completed'; await item.save();
    return res.status(201).json({ result: { selectedSuspectId: selected, actualSuspectId: item.solution.culpritId, isCorrect, score: answer.score, submittedAt: answer.submittedAt, solution: item.solution } });
  } catch (error) { if (error.code === 11000) return res.status(409).json({ message: 'An answer has already been submitted.' }); return next(error); }
}
export async function result(req, res, next) {
  try { if (!validId(req.params.id)) return res.status(404).json({ message: 'Investigation not found.' });
    const item = await Investigation.findOne({ _id: req.params.id, userId: req.userId }).select('+solution');
    if (!item) return res.status(404).json({ message: 'Investigation not found.' });
    if (item.status !== 'completed') return res.status(403).json({ message: 'Submit your culprit selection to view the case solution.' });
    const answer = await UserAnswer.findOne({ investigationId: item._id, userId: req.userId });
    if (!answer) return res.status(404).json({ message: 'Investigation result not found.' });
    return res.json({ investigation: publicCase(item), result: { selectedSuspectId: answer.selectedSuspectId, actualSuspectId: item.solution.culpritId, isCorrect: answer.isCorrect, score: answer.score, submittedAt: answer.submittedAt, solution: item.solution } });
  } catch (error) { return next(error); }
}




