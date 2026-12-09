import { describe, it, expect } from 'vitest';
import { CURRENCIES } from '../src/context/CurrencyContext';

describe('INR Currency Formatting Module', () => {
  it('supports INR only', () => {
    expect(Object.keys(CURRENCIES)).toEqual(['INR']);
    expect(CURRENCIES.INR.code).toBe('INR');
    expect(CURRENCIES.INR.symbol).toBe('₹');
  });

  it('formats INR prices with Indian numbering comma placement', () => {
    // 100 base * 83.5 = 8,350 INR
    expect(CURRENCIES.INR.format(100)).toBe('₹8,350');

    // 1190 base * 83.5 = 99,365 INR
    expect(CURRENCIES.INR.format(1190)).toBe('₹99,365');
  });

  it('handles zero and fractional prices gracefully', () => {
    expect(CURRENCIES.INR.format(0)).toBe('₹0');
    // Foaming shoe cleaner at $7.17 * 83.5 ~= ₹599
    expect(CURRENCIES.INR.format(7.17)).toBe('₹599');
  });
});
