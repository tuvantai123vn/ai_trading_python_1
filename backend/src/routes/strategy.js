import { Router } from 'express';
import axios from 'axios';
import { auth } from '../middleware/auth.js';
import Signal from '../models/Signal.js';

export default function strategyRoutes(cfg) {
  const router = Router();

  router.post('/predict', auth(cfg, ['admin','trader']), async (req, res) => {
    const { symbol='BTCUSDT', interval='1m' } = req.body;
    const { data } = await axios.post(`${cfg.PYTHON_AI_URL}/predict`, { symbol, interval });
    const saved = await Signal.create(data);
    res.json(saved);
  });

  router.post('/train', auth(cfg, ['admin']), async (req, res) => {
    const { symbol='BTCUSDT', interval='1m', epochs=3 } = req.body;
    const { data } = await axios.post(`${cfg.PYTHON_AI_URL}/train`, { symbol, interval, epochs });
    res.json(data);
  });

  return router;
}
