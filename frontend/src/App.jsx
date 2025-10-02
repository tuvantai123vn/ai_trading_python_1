import React, { useState } from 'react';
import { Layout, Menu } from 'antd';
import Dashboard from './pages/Dashboard.jsx';
import Backtest from './pages/Backtest.jsx';
import Settings from './pages/Settings.jsx';
import Login from './pages/Login.jsx';

const { Header, Content, Sider } = Layout;

export default function App() {
  const [page, setPage] = useState('Dashboard');
  const Page = page === 'Dashboard' ? <Dashboard/> :
               page === 'Backtest' ? <Backtest/> :
               page === 'Settings' ? <Settings/> :
               <Login/>;

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider>
        <div style={{ color:'#fff', padding:12, fontWeight:700 }}>Trading AI</div>
        <Menu theme="dark" mode="inline" defaultSelectedKeys={['Dashboard']} onClick={(e)=>setPage(e.key)} items={[
          { key:'Dashboard', label:'Dashboard' },
          { key:'Backtest', label:'Backtest' },
          { key:'Settings', label:'Settings' },
          { key:'Login', label:'Login' },
        ]} />
      </Sider>
      <Layout>
        <Header style={{ background:'#fff' }} />
        <Content style={{ margin: '16px' }}>
          {Page}
        </Content>
      </Layout>
    </Layout>
  );
}
