import React from 'react';
import './Navbar.css';

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <a href="#home" className="navbar-logo">个人网站</a>
        <ul className="navbar-menu">
          <li className="navbar-item">
            <a href="#home" className="navbar-link">首页</a>
          </li>
          <li className="navbar-item">
            <a href="#about" className="navbar-link">关于</a>
          </li>
          <li className="navbar-item">
            <a href="#projects" className="navbar-link">项目</a>
          </li>
          <li className="navbar-item">
            <a href="#contact" className="navbar-link">联系</a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;