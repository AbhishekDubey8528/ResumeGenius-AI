import mongoose from 'mongoose';

const historySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['resume', 'study'], required: true },
  originalTitle: { type: String, required: true },
  originalContent: { type: String, required: true },
  analysisResult: { type: mongoose.Schema.Types.Mixed, required: true },
}, { timestamps: true });

const History = mongoose.model('History', historySchema);
export default History;
