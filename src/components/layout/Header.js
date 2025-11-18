import React from 'react';
import { Layout, Avatar, Dropdown, Space, Typography } from 'antd';
import { UserOutlined, LogoutOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import './Header.css';

const { Header } = Layout;
const { Text } = Typography;

function AppHeader() {
  const navigate = useNavigate();

  const userRaw = localStorage.getItem('user');
  let userName = '';
  try {
    const userObj = userRaw ? JSON.parse(userRaw) : null;
    userName = (userObj && (userObj.name || userObj.username)) || userRaw || '';
  } catch {
    userName = userRaw || '';
  }

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/signin');
  };

  const handleAccount = () => {
    navigate('/account');
  };

  return (
    <Header className="app-header">
      <div className="header-content">
        <div className="header-left">
          <img src="/mark.ico" alt="logo" className="logo-img" />
          <div className="header-title">
          </div>
        </div>

        <div className="header-right">
          <Dropdown menu={{ items: [
            // { key: 'account', label: 'Account', onClick: handleAccount },
            { key: 'logout', icon: <LogoutOutlined />, label: 'Logout', onClick: handleLogout }
          ] }} trigger={["click"]} placement="bottomRight">
            <button className="ant-dropdown-link" onClick={e => e.preventDefault()}>
              <Space align="center">
                <Avatar icon={<UserOutlined />} />
                <Text className="user-name">{userName || 'User'}</Text>
              </Space>
            </button>
          </Dropdown>
        </div>
      </div>
    </Header>
  );
}

export default AppHeader;
