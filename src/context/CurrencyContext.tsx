import React, { createContext, useContext } from 'react';
import type { CurrencyCode, CurrencyConfig } from '../types';

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  INR: {
    code: 'INR',
    symbol: '₹',
    rate: 83.5,
    format: (val: number) => `₹${Math.round(val * 83.5).toLocaleString('en-IN')}`
  }
};

interface CurrencyContextType {
  currentCurrency: CurrencyCode;
  formatPrice: (amountInBase: number) => string;
  config: CurrencyConfig;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const currentCurrency: CurrencyCode = 'INR';
  const config = CURRENCIES.INR;

  const formatPrice = (amountInBase: number) => {
    return config.format(amountInBase);
  };

  return (
    <CurrencyContext.Provider value={{ currentCurrency, formatPrice, config }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error('useCurrency must be used within CurrencyProvider');
  return ctx;
};
