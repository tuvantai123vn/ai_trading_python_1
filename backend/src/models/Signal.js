import mongoose from 'mongoose';

const signalSchema = new mongoose.Schema({
  symbol: String,
  signal: { type: String, enum: ['LONG','SHORT','FLAT'] },
  confidence: Number,
  features: Object,
  source: { type: String, default: 'ai' }
}, { timestamps: true });

export default mongoose.model('Signal', signalSchema);
