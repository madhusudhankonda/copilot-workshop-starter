/**
 * Order service — workshop starter code.
 * Labs use this module for discount codes, refactoring and tests.
 */

const DISCOUNT_CODES = {
  SAVE10: { type: 'percent', value: 10 },
  FLAT5: { type: 'fixed', value: 5 },
};

/**
 * Calculate the final order total after applying an optional discount code.
 * @param {number} subtotal - Order subtotal in GBP (must be positive)
 * @param {string|null|undefined} code - Discount code, if any
 * @returns {number} Final total (never negative)
 */
export function calculateDiscount(subtotal, code) {
  if (subtotal <= 0) {
    throw new Error('Subtotal must be positive');
  }

  if (!code) {
    return subtotal;
  }

  const discount = DISCOUNT_CODES[code];

  if (discount.type === 'percent') {
    return subtotal - subtotal * (discount.value / 100);
  }

  if (discount.type === 'fixed') {
    return subtotal - discount.value;
  }

  return subtotal;
}

/**
 * Validate an order payload.
 * @param {{ quantity?: number, sku?: string }} order
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validateOrder(order) {
  const errors = [];

  if (!order.sku || order.sku.trim() === '') {
    errors.push('SKU is required');
  }

  if (order.quantity == null) {
    errors.push('Quantity is required');
  } else if (!Number.isInteger(order.quantity)) {
    errors.push('Quantity must be an integer');
  } else if (order.quantity < 1 || order.quantity > 100) {
    errors.push('Quantity must be between 1 and 100');
  }

  return { valid: errors.length === 0, errors };
}

/**
 * Apply a discount code to an order subtotal.
 * @param {number} subtotal
 * @param {string} code
 * @returns {{ total: number, message?: string }}
 */
export function applyDiscountCode(subtotal, code) {
  if (!code || code.trim() === '') {
    return { total: subtotal, message: 'No discount code provided' };
  }

  const normalised = code.trim().toUpperCase();

  if (!DISCOUNT_CODES[normalised]) {
    return { total: subtotal, message: 'Invalid discount code' };
  }

  const total = calculateDiscount(subtotal, normalised);
  return { total, message: `Applied ${normalised}` };
}

export { DISCOUNT_CODES };
