import React from 'react';
import './About.css';

const About: React.FC = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <h2 className="section-title">关于我</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              我是一名充满热情的全栈开发者，拥有多年构建网络应用的经验。
              我喜欢解决复杂问题，并创建既美观又实用的解决方案。
            </p>
            <p>
              我的技术栈包括 React、TypeScript、Node.js、Python 等。
              我持续学习新技术，并致力于编写干净、可维护的代码。
            </p>
            <div className="skills">
              <h3>技能</h3>
              <div className="skill-tags">
                <span className="skill-tag">JavaScript</span>
                <span className="skill-tag">TypeScript</span>
                <span className="skill-tag">React</span>
                <span className="skill-tag">Node.js</span>
                <span className="skill-tag">Python</span>
                <span className="skill-tag">HTML/CSS</span>
                <span className="skill-tag">Git</span>
                <span className="skill-tag">Docker</span>
              </div>
            </div>
          </div>
          <div className="about-image">
            <div className="image-placeholder">
              {/* 这里可以放置个人照片 */}
              <div className="placeholder-text">个人照片</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;