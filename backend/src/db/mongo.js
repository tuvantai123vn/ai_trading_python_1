import mongoose from 'mongoose';

export default async function connectMongo(uri) {
  if (!uri) throw new Error('MONGO_URI missing');
  await mongoose.connect(uri, { dbName: 'trading_ai' });
  console.log('[mongo] connected');
}
