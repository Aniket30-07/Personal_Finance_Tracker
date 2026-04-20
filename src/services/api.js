import axios from 'axios';

// Using exchangerate-api which provides free access for primary currencies
const EXCHANGE_API_URL = 'https://api.exchangerate-api.com/v4/latest/';

export const fetchExchangeRates = async (baseCurrency = 'INR') => {
  try {
    const response = await axios.get(`${EXCHANGE_API_URL}${baseCurrency}`);
    return response.data.rates;
  } catch (error) {
    console.error('Error fetching exchange rates', error);
    return null;
  }
};
