import mongoose from 'mongoose';

const suspectSchema = new mongoose.Schema({
  suspectId: { type: String, required: true }, name: { type: String, required: true }, age: Number,
  occupation: String, profileDescription: String, relationship: String, motive: String, alibi: String,
  suspiciousBehaviour: String, imageUrl: String
}, { _id: false });
const evidenceSchema = new mongoose.Schema({
  evidenceId: { type: String, required: true }, title: { type: String, required: true }, type: { type: String, required: true },
  description: String, content: mongoose.Schema.Types.Mixed, imageUrl: String, videoUrl: String, timestamp: String,
  relatedSuspectIds: [String], investigationRelevance: String, metadata: mongoose.Schema.Types.Mixed
}, { _id: false });
const investigationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  caseTitle: { type: String, required: true }, scenario: { type: String, required: true }, category: String,
  difficulty: { type: String, enum: ['easy', 'medium', 'hard'], required: true }, incidentDescription: String,
  location: String, incidentDate: String, victim: mongoose.Schema.Types.Mixed, suspects: [suspectSchema], evidence: [evidenceSchema],
  timeline: [mongoose.Schema.Types.Mixed], mediaStatus: { type: String, enum: ['not_configured', 'generated', 'partial'] }, solution: { type: mongoose.Schema.Types.Mixed, required: true, select: false },
  status: { type: String, enum: ['in_progress', 'completed'], default: 'in_progress' }, startedAt: { type: Date, default: Date.now }
}, { timestamps: true });
export default mongoose.model('Investigation', investigationSchema);

