import React from 'react';
import { Layout, Spin } from 'antd';
import AppHeader from './Header';
import AppFooter from './Footer';
import './MainLayout.css';

const { Content } = Layout;

function MainLayout({ children, loading = false }) {
  return (
    <Layout className="main-layout">
      <AppHeader />
      
      <Content className="main-content">
        <div className="content-container">
          <Spin spinning={loading} size="large" tip="Loading...">
            {children}
          </Spin>
        </div>
      </Content>

      <AppFooter />
    </Layout>
  );
}

export default MainLayout;
