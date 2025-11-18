import React from 'react';
import { Layout } from 'antd';
import './Footer.css';

const { Footer } = Layout;

function AppFooter() {
  const currentYear = new Date().getFullYear();
  
  return (
    <Footer className="app-footer">
      <div className="footer-content">
        <p>&copy; {currentYear} Flex Living. All rights reserved.</p>
        <div className="footer-links">
          <a href="#privacy">Privacy Policy</a>
          <span className="divider">|</span>
          <a href="#terms">Terms of Service</a>
        </div>
      </div>
    </Footer>
  );
}

export default AppFooter;
