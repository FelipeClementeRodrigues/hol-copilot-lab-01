import { describe, it, expect } from 'vitest';
import { formatPrice, calculateTotal, validateEmail } from './helpers';

describe('helpers', () => {
  it('formats prices as USD currency', () => {
    expect(formatPrice(10)).toBe('$10.00');
    expect(formatPrice(10.5)).toBe('$10.50');
  });

  it('calculates the total for a list of items', () => {
    const items = [
      { price: 10, quantity: 2 },
      { price: 5.5, quantity: 3 }
    ];

    expect(calculateTotal(items)).toBe(10 * 2 + 5.5 * 3);
  });

  it('validates email addresses correctly', () => {
    expect(validateEmail('user@example.com')).toBe(true);
    expect(validateEmail('invalid-email')).toBe(false);
    expect(validateEmail('user@localhost')).toBe(false);
  });
});
