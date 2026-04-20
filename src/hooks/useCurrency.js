import { useState, useEffect } from 'react';
import { fetchExchangeRates } from '../services/api';

export const useCurrency = (baseCurrency = 'INR') => {
  const [rates, setRates] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const getRates = async () => {
      setLoading(true);
      const data = await fetchExchangeRates(baseCurrency);
      if (active) {
        setRates(data);
        setLoading(false);
      }
    };
    getRates();
    return () => { active = false; };
  }, [baseCurrency]);

  const convertCurrency = (amount, targetCurrency) => {
    if (!rates || !rates[targetCurrency]) return amount;
    return amount * rates[targetCurrency];
  };

  return { rates, loading, convertCurrency };
};
