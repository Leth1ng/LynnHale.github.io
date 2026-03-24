import React from 'react';
import './Contact.css';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <h2 className="section-title">联系我</h2>
        <div className="contact-content">
          <div className="contact-info">
            <p>如果您有项目想法或想合作，请随时联系我！</p>
            <div className="contact-details">
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <span>email@example.com</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📱</span>
                <span>+86 138 0000 0000</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <span>中国，北京</span>
              </div>
            </div>
            <div className="social-links">
              <a href="https://github.com" className="social-link">GitHub</a>
              <a href="https://linkedin.com" className="social-link">LinkedIn</a>
              <a href="https://twitter.com" className="social-link">Twitter</a>
              <a href="https://wechat.com" className="social-link">WeChat</a>
            </div>
          </div>
          <form className="contact-form">
            <div className="form-group">
              <label htmlFor="name">姓名</label>
              <input type="text" id="name" placeholder="您的姓名" />
            </div>
            <div className="form-group">
              <label htmlFor="email">邮箱</label>
              <input type="email" id="email" placeholder="您的邮箱" />
            </div>
            <div className="form-group">
              <label htmlFor="message">消息</label>
              <textarea id="message" rows={4} placeholder="您的消息"></textarea>
            </div>
            <button type="submit" className="submit-btn">发送消息</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;