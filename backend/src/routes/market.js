import { Router } from 'express';
import makeBinance from '../services/binance.js';
import { auth } from '../middleware/auth.js';

export default function marketRoutes(cfg) {
  const router = Router();
  const binance = makeBinance(cfg);

  router.get('/klines', auth(cfg), async (req, res) => {
    const { symbol='BTCUSDT', interval='1m', limit=200 } = req.query;
    const data = await binance.futuresKlines(symbol, interval, Number(limit));
    res.json(data);
  });

  router.get('/account', auth(cfg, ['admin','trader']), async (_req, res) => {
    const data = await binance.accountInfo();
    res.json(data);
  });

  return router;
}
