import axios from 'axios';
import crypto from 'crypto';

export default function makeBinance(cfg) {
  const BASE = cfg.BINANCE_BASE_URL;
  const KEY = cfg.BINANCE_API_KEY || '';
  const SECRET = cfg.BINANCE_API_SECRET || '';

  function sign(query) {
    return crypto.createHmac('sha256', SECRET).update(query).digest('hex');
  }

  async function futuresKlines(symbol='BTCUSDT', interval='1m', limit=500) {
    const url = `${BASE}/fapi/v1/klines?symbol=${symbol}&interval=${interval}&limit=${limit}`;
    const { data } = await axios.get(url);
    return data;
  }

  async function newOrder({ symbol, side, type='MARKET', quantity, price, recvWindow=5000 }) {
    const timestamp = Date.now();
    const params = new URLSearchParams({ symbol, side, type, timestamp: String(timestamp), recvWindow: String(recvWindow) });
    if (price) params.append('price', String(price));
    if (quantity) params.append('quantity', String(quantity));
    const signature = sign(params.toString());
    const { data } = await axios.post(`${BASE}/fapi/v1/order?${params.toString()}&signature=${signature}`, null, {
      headers: { 'X-MBX-APIKEY': KEY }
    });
    return data;
  }

  async function accountInfo() {
    const timestamp = Date.now();
    const params = new URLSearchParams({ timestamp: String(timestamp) });
    const signature = sign(params.toString());
    const { data } = await axios.get(`${BASE}/fapi/v2/account?${params.toString()}&signature=${signature}`, {
      headers: { 'X-MBX-APIKEY': KEY }
    });
    return data;
  }

  return { futuresKlines, newOrder, accountInfo };
}
