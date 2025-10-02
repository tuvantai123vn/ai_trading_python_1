import { Router } from 'express';
import makeBinance from '../services/binance.js';
import { auth } from '../middleware/auth.js';
import Order from '../models/Order.js';

export default function ordersRoutes(cfg) {
  const router = Router();
  const binance = makeBinance(cfg);

  router.post('/', auth(cfg, ['admin','trader']), async (req, res) => {
    const { symbol, side, quantity, type='MARKET', price } = req.body;
    const data = await binance.newOrder({ symbol, side, type, quantity, price });
    const order = await Order.create({
      userId: req.user.sub, symbol, side, qty: quantity, price: data.avgPrice || price,
      status: data.status, exchangeOrderId: data.orderId, meta: data
    });
    res.json({ ok: true, order });
  });

  return router;
}
