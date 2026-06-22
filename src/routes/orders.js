import express from 'express';
import { applyDiscountCode, validateOrder } from '../orderService.js';

const UNIT_PRICE = 25;

export function createOrdersRouter() {
  const router = express.Router();

  router.post('/', (req, res) => {
    const validation = validateOrder(req.body);

    if (!validation.valid) {
      return res.status(400).json({ errors: validation.errors });
    }

    const subtotal = req.body.quantity * UNIT_PRICE;
    const { code } = req.body;
    const { total, message } = applyDiscountCode(subtotal, code);

    if (code && message === 'Invalid discount code') {
      return res.status(400).json({ error: message });
    }

    return res.status(201).json({
      sku: req.body.sku,
      quantity: req.body.quantity,
      subtotal,
      total,
      discountMessage: message,
    });
  });

  return router;
}
