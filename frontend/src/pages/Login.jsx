import React, { useState } from 'react';
import { Card, Input, Button, message } from 'antd';
import api, { setToken } from '../services/api.js';

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onLogin = async () => {
    try {
      const { data } = await api.post('/auth/login', { email, password });
      setToken(data.token);
      message.success('Logged in');
    } catch (e) { message.error('Login failed'); }
  };

  return (
    <Card title="Login" style={{ maxWidth: 420 }}>
      <Input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} style={{ marginBottom:12 }}/>
      <Input.Password placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} style={{ marginBottom:12 }}/>
      <Button type="primary" onClick={onLogin}>Login</Button>
    </Card>
  );
}
