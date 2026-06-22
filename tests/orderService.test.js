import {
  applyDiscountCode,
  calculateDiscount,
  validateOrder,
} from '../src/orderService.js';

describe('validateOrder', () => {
  it('accepts a valid order', () => {
    const result = validateOrder({ sku: 'WIDGET-01', quantity: 2 });
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it('rejects missing SKU', () => {
    const result = validateOrder({ quantity: 1 });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('SKU is required');
  });
});

describe('calculateDiscount', () => {
  it('returns subtotal when no code is provided', () => {
    expect(calculateDiscount(100)).toBe(100);
  });

  it('applies SAVE10 as 10% off', () => {
    expect(calculateDiscount(100, 'SAVE10')).toBe(90);
  });

  // TODO (Lab 1): add tests for FLAT5, invalid codes, empty code, and edge cases
});

describe('applyDiscountCode', () => {
  it('returns subtotal for an invalid code', () => {
    const result = applyDiscountCode(50, 'NOTREAL');
    expect(result.total).toBe(50);
    expect(result.message).toBe('Invalid discount code');
  });

  // TODO (Lab 1): add tests for SAVE10, FLAT5 and empty code → 400-style behaviour
});
