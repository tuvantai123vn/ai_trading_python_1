import React, { useState } from 'react';
import { Card, Button, InputNumber, Select, message } from 'antd';
import api from '../services/api.js';

export default function TradePanel({ symbol }){
  const [side, setSide] = useState('BUY');
  const [qty, setQty] = useState(0.001);

  const send = async () => {
    try {
      const { data } = await api.post('/orders', { symbol, side, quantity: qty });
      message.success(`Order ${data.order?.status}`);
    } catch(e){ message.error('Order failed (API key testnet?)'); }
  };

  return (
    <Card title="Trade Panel" style={{ marginBottom:16 }}>
      <div style={{ display:'flex', gap:8 }}>
        <Select value={side} onChange={setSide} options={[{value:'BUY',label:'BUY'},{value:'SELL',label:'SELL'}]} />
        <InputNumber value={qty} onChange={setQty} min={0} step={0.001}/>
        <Button type="primary" onClick={send}>Send</Button>
      </div>
    </Card>
  );
}
