import mongoose from 'mongoose';
const answerSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  investigationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Investigation', required: true, unique: true },
  selectedSuspectId: { type: String, required: true }, actualSuspectId: { type: String, required: true, select: false },
  isCorrect: { type: Boolean, required: true }, score: { type: Number, required: true }, submittedAt: { type: Date, default: Date.now }
}, { timestamps: true });
export default mongoose.model('UserAnswer', answerSchema);
