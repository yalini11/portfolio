import React from 'react';

export default function Education() {
  const timelineData = [
    {
      date: '2023 - 2027',
      title: 'B.Tech in Artificial Intelligence & Data Science',
      subtitle: 'Dr. Mahalingam College of Engineering and Technology',
      description: 'Specializing in machine learning algorithms, deep learning, statistical modeling, data structures, and full-stack software development.',
      tags: ['CGPA: 8.2', 'AI/ML Focus', 'Software Engg'],
      delay: ''
    },
    {
      date: 'Higher Secondary',
      title: 'HSC Education',
      subtitle: 'State Board Examination',
      description: 'Completed secondary school with strong foundational scores in Mathematics, Physics, and Computer Science.',
      tags: ['Score: 77%', 'Mathematics & Computer Science'],
      delay: 'delay-2'
    },
    {
      date: 'SSLC',
      title: 'SSLC Education',
      subtitle: 'Secondary School Leaving Certificate',
      description: 'Successfully passed SSLC board examinations with top performance in core sciences and analytical subjects.',
      tags: ['Status: Pass'],
      delay: 'delay-3'
    }
  ];

  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header reveal active">
          <span className="section-tag">Academic Background</span>
          <h2 className="section-title">Education Timeline</h2>
          <p className="section-subtitle">Consistent academic dedication and specialized technical training.</p>
        </div>

        <div className="timeline">
          {timelineData.map((item, idx) => (
            <div className={`timeline-item reveal-left active ${item.delay}`} key={idx}>
              <div className="timeline-dot" />
              <div className="glass-card timeline-content">
                <span className="timeline-date">{item.date}</span>
                <h3 className="timeline-title">{item.title}</h3>
                <h4 className="timeline-subtitle">{item.subtitle}</h4>
                <p className="timeline-description">{item.description}</p>
                <div className="tech-tags">
                  {item.tags.map((tag, tIdx) => (
                    <span className="tech-tag" key={tIdx}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
