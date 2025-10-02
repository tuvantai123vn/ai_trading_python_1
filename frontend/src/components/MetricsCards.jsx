import React from 'react';
import { Row, Col, Card, Statistic } from 'antd';

export default function MetricsCards(){
  return (
    <Row gutter={12} style={{ marginBottom:12 }}>
      <Col span={6}><Card><Statistic title="Balance (demo)" value={10000} precision={2}/></Card></Col>
      <Col span={6}><Card><Statistic title="Today PnL (demo)" value={12.34} precision={2}/></Card></Col>
      <Col span={6}><Card><Statistic title="Win Rate (demo)" value={52.3} suffix="%"/></Card></Col>
      <Col span={6}><Card><Statistic title="Trades (demo)" value={123}/></Card></Col>
    </Row>
  );
}
