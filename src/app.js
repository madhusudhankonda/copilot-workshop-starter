import express from 'express';
import { createOrdersRouter } from './routes/orders.js';

export function createApp() {
  const app = express();
  app.use(express.json());
  app.use('/orders', createOrdersRouter());
  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });
  return app;
}
