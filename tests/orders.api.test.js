import request from 'supertest';
import { createApp } from '../src/app.js';

describe('POST /orders', () => {
  const app = createApp();

  it('creates an order without a discount code', async () => {
    const response = await request(app)
      .post('/orders')
      .send({ sku: 'WIDGET-01', quantity: 2 });

    expect(response.status).toBe(201);
    expect(response.body.total).toBe(50);
  });

  it('returns 400 for invalid quantity', async () => {
    const response = await request(app)
      .post('/orders')
      .send({ sku: 'WIDGET-01', quantity: 0 });

    expect(response.status).toBe(400);
  });

  // TODO (Lab 1): add API tests for SAVE10, FLAT5 and invalid discount codes
});
