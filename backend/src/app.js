import express from 'express';
import cors from 'cors';
import cfg from './config.js';
import connectMongo from './db/mongo.js';
import authRoutes from './routes/auth.js';
import marketRoutes from './routes/market.js';
import ordersRoutes from './routes/orders.js';
import strategyRoutes from './routes/strategy.js';

const app = express();
app.use(cors());
app.use(express.json());

await connectMongo(cfg.MONGO_URI);

app.get('/health', (_, res) => res.json({ ok: true }));
app.use('/auth', authRoutes(cfg));
app.use('/market', marketRoutes(cfg));
app.use('/orders', ordersRoutes(cfg));
app.use('/strategy', strategyRoutes(cfg));

app.listen(cfg.PORT, () => console.log(`[backend] listening on ${cfg.PORT}`));
