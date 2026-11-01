import mongoose from 'mongoose';
const noteSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  investigationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Investigation', required: true, index: true },
  content: { type: String, required: true, trim: true, maxlength: 10000 }
}, { timestamps: true });
export default mongoose.model('InvestigationNote', noteSchema);
