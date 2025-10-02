import React from 'react';
import { Card, Table } from 'antd';

export default function HistoryTable(){
  const cols = [
    { title:'Time', dataIndex:'time' },
    { title:'Symbol', dataIndex:'symbol' },
    { title:'Side', dataIndex:'side' },
    { title:'Qty', dataIndex:'qty' },
    { title:'Price', dataIndex:'price' },
    { title:'Status', dataIndex:'status' },
  ];
  const rows = [];
  return <Card title="History"><Table rowKey="time" columns={cols} dataSource={rows}/></Card>;
}
