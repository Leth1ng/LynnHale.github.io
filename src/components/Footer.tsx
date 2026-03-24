import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-info">
            <h3 className="footer-logo">个人网站</h3>
            <p>致力于创建优秀的数字体验</p>
          </div>
          <div className="footer-links">
            <h4>快速链接</h4>
            <ul>
              <li><a href="#home">首页</a></li>
              <li><a href="#about">关于</a></li>
              <li><a href="#projects">项目</a></li>
              <li><a href="#contact">联系</a></li>
            </ul>
          </div>
          <div className="footer-social">
            <h4>社交平台</h4>
            <div className="social-icons">
              <a href="https://github.com" className="social-icon">GitHub</a>
              <a href="https://linkedin.com" className="social-icon">LinkedIn</a>
              <a href="https://twitter.com" className="social-icon">Twitter</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {currentYear} 个人网站. 保留所有权利.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;