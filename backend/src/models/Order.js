import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  symbol: String,
  side: { type: String, enum: ['BUY','SELL'] },
  type: { type: String, default: 'MARKET' },
  qty: Number,
  price: Number,
  status: String,
  exchangeOrderId: String,
  meta: Object
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);
