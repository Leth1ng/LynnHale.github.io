import React from 'react';
import './Projects.css';

const Projects: React.FC = () => {
  const projects = [
    {
      title: '电子商务平台',
      description: '使用 React 和 Node.js 构建的全功能电子商务网站，包含购物车、支付集成和用户认证。',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      link: '#',
    },
    {
      title: '任务管理应用',
      description: '具有实时协作功能的拖放式任务管理应用程序，使用 WebSockets 实现即时更新。',
      technologies: ['React', 'TypeScript', 'Socket.io', 'Express'],
      link: '#',
    },
    {
      title: '数据可视化仪表板',
      description: '交互式数据可视化仪表板，显示来自多个来源的实时指标和图表。',
      technologies: ['D3.js', 'React', 'Python', 'Flask'],
      link: '#',
    },
    {
      title: '移动端天气应用',
      description: '使用 React Native 开发的跨平台天气应用程序，提供实时预报和位置服务。',
      technologies: ['React Native', 'OpenWeather API', 'Redux'],
      link: '#',
    },
  ];

  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <h2 className="section-title">我的项目</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-technologies">
                {project.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className="technology-tag">{tech}</span>
                ))}
              </div>
              <a href={project.link} className="project-link">查看详情 →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;