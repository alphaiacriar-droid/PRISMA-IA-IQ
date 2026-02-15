import { Candle } from '../types';

export const generateNextCandle = (prevCandle: Candle, timeIncrement: number = 15): Candle => {
  const volatility = 0.0002;
  const change = (Math.random() - 0.5) * volatility;
  const open = prevCandle.close;
  const close = open + change;
  const high = Math.max(open, close) + Math.random() * volatility * 0.5;
  const low = Math.min(open, close) - Math.random() * volatility * 0.5;
  
  return {
    time: prevCandle.time + timeIncrement,
    open,
    close,
    high,
    low
  };
};

export const generateInitialHistory = (count: number, startTime: number): Candle[] => {
  const history: Candle[] = [];
  let currentPrice = 1.1000;
  
  for (let i = 0; i < count; i++) {
    const time = startTime - (count - i) * 15;
    const volatility = 0.0003;
    const change = (Math.random() - 0.5) * volatility;
    const open = currentPrice;
    const close = open + change;
    const high = Math.max(open, close) + Math.random() * volatility * 0.5;
    const low = Math.min(open, close) - Math.random() * volatility * 0.5;
    
    history.push({ time, open, close, high, low });
    currentPrice = close;
  }
  return history;
};
