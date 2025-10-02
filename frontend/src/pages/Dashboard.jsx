import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Button, Select, message } from 'antd';
import Candles from '../components/Candles.jsx';
import OrderBook from '../components/OrderBook.jsx';
import TradePanel from '../components/TradePanel.jsx';
import HistoryTable from '../components/HistoryTable.jsx';
import MetricsCards from '../components/MetricsCards.jsx';
import api from '../services/api.js';

export default function Dashboard() {
  const [symbol, setSymbol] = useState('BTCUSDT');
  const [klines, setKlines] = useState([]);

  const loadKlines = async () => {
    try {
      const { data } = await api.get('/market/klines', { params: { symbol, interval:'1m', limit:200 }});
      setKlines(data);
    } catch (e) { message.error('Load klines failed'); }
  };

  const predict = async () => {
    try {
      const { data } = await api.post('/strategy/predict', { symbol, interval:'1m' });
      message.success(`Signal: ${data.signal} (${Math.round(data.confidence*100)}%)`);
    } catch (e) { message.error('Predict failed (đã login chưa?)'); }
  };

  useEffect(()=>{ loadKlines(); }, [symbol]);

  return (
    <div>
      <Row gutter={[16,16]}>
        <Col span={24}>
          <MetricsCards/>
        </Col>
        <Col span={16}>
          <Card title="Chart">
            <div style={{ display:'flex', gap:12, marginBottom:12 }}>
              <Select value={symbol} onChange={setSymbol} options={[
                { value:'BTCUSDT', label:'BTCUSDT' },
                { value:'ETHUSDT', label:'ETHUSDT' }
              ]}/>
              <Button onClick={loadKlines}>Refresh</Button>
              <Button type="primary" onClick={predict}>AI Predict</Button>
            </div>
            <Candles data={klines}/>
          </Card>
        </Col>
        <Col span={8}>
          <OrderBook/>
          <TradePanel symbol={symbol}/>
        </Col>
        <Col span={24}>
          <HistoryTable/>
        </Col>
      </Row>
    </div>
  );
}
