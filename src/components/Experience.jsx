import React from 'react';
import { Building2, CheckCircle2, Brain } from 'lucide-react';
import TechIcon from './TechIcon';

export default function Experience() {
  const deliverables = [
    'Data Preprocessing & Cleaning Pipelines',
    'Feature Selection & Dimensionality Engineering',
    'Exploratory Data Visualization & Insight Reporting',
    'Supervised Machine Learning Model Implementation'
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header reveal active">
          <span className="section-tag">Industry Experience</span>
          <h2 className="section-title">Internship</h2>
          <p className="section-subtitle">Gaining practical industry exposure in machine learning and data engineering.</p>
        </div>

        <div className="timeline">
          <div className="timeline-item reveal active">
            <div className="timeline-dot" />
            <div className="glass-card timeline-content">
              <div
                className="timeline-company-header"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  marginBottom: '0.35rem'
                }}
              >
                <span className="timeline-date">Internship</span>
                <div
                  className="timeline-company-name"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    color: 'var(--color-primary)',
                    fontWeight: 600,
                    fontSize: '0.84rem'
                  }}
                >
                  <Building2 size={15} /> Techvolt Software Pvt Ltd
                </div>
              </div>

              <h3 className="timeline-title">Data Science Intern</h3>
              <p className="timeline-description">
                Worked on end-to-end data pipelines, predictive model prototyping, feature engineering, exploratory data visualization, and ML model evaluation.
              </p>

              <div className="timeline-deliverables-wrapper">
                <h5 className="timeline-deliverables-title">
                  Core Deliverables:
                </h5>
                <ul className="project-features">
                  {deliverables.map((item, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={13} style={{ color: 'var(--color-primary)', display: 'inline', flexShrink: 0 }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="tech-tags">
                <span className="tech-tag"><TechIcon name="Python" size={13} /> Python</span>
                <span className="tech-tag"><TechIcon name="Scikit-learn" size={13} /> Scikit-learn</span>
                <span className="tech-tag"><TechIcon name="Pandas" size={13} /> Pandas</span>
                <span className="tech-tag"><TechIcon name="NumPy" size={13} /> NumPy</span>
                <span className="tech-tag"><Brain size={13} /> Machine Learning</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
