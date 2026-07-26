import React from 'react';
import TechIcon from './TechIcon';

export default function Skills() {
  const row1Skills = [
    { name: 'Python', category: 'Programming' },
    { name: 'Java', category: 'Programming' },
    { name: 'JavaScript', category: 'Frontend & Web' },
    { name: 'HTML', category: 'Web Frontend' },
    { name: 'CSS', category: 'Web Styling' },
    { name: 'Node.js', category: 'Backend Runtime' },
    { name: 'Express', category: 'Backend Framework' },
    { name: 'MongoDB', category: 'NoSQL Database' }
  ];

  const row2Skills = [
    { name: 'MySQL', category: 'Relational DB' },
    { name: 'Scikit-Learn', category: 'Data Science' },
    { name: 'Pandas', category: 'Data Analytics' },
    { name: 'NumPy', category: 'Scientific Computing' },
    { name: 'Matplotlib', category: 'Data Visualization' },
    { name: 'VS Code', category: 'Development Tool' },
    { name: 'Jupyter Notebook', category: 'Data Science Tool' },
    { name: 'Google Colab', category: 'Cloud Environment' }
  ];

  return (
    <section id="skills" className="section skills-big-section" style={{ background: 'var(--bg-secondary)', overflow: 'hidden' }}>
      <div className="container">
        <div className="section-header reveal active" style={{ marginBottom: '3.5rem' }}>
          <span className="section-tag">Technical Proficiency</span>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">Core languages, frameworks, databases, data science tools, and platforms I work with.</p>
        </div>
      </div>

      {/* Row 1: Leftward Infinite Marquee */}
      <div className="big-marquee-wrapper">
        <div className="big-marquee-track marquee-left">
          {[...row1Skills, ...row1Skills, ...row1Skills].map((item, idx) => (
            <div className="big-skill-card glass-card" key={`r1-${idx}`}>
              <div className="big-skill-icon-wrapper">
                <TechIcon name={item.name} size={44} />
              </div>
              <div className="big-skill-info">
                <h3 className="big-skill-name">{item.name}</h3>
                <span className="big-skill-category">{item.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Rightward Infinite Marquee */}
      <div className="big-marquee-wrapper" style={{ marginTop: '1.8rem' }}>
        <div className="big-marquee-track marquee-right">
          {[...row2Skills, ...row2Skills, ...row2Skills].map((item, idx) => (
            <div className="big-skill-card glass-card" key={`r2-${idx}`}>
              <div className="big-skill-icon-wrapper">
                <TechIcon name={item.name} size={44} />
              </div>
              <div className="big-skill-info">
                <h3 className="big-skill-name">{item.name}</h3>
                <span className="big-skill-category">{item.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

