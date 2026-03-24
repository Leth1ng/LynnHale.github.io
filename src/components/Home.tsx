import React from 'react';
import './Home.css';

const Home: React.FC = () => {
  return (
    <section id="home" className="home">
      <div className="home-container">
        <h1 className="home-title">欢迎来到我的个人网站</h1>
        <p className="home-subtitle">我是开发者，专注于创建优秀的网络体验</p>
        <div className="home-buttons">
          <a href="#projects" className="btn btn-primary">查看我的项目</a>
          <a href="#contact" className="btn btn-secondary">联系我</a>
        </div>
      </div>
    </section>
  );
};

export default Home;