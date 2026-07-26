import React, { useState } from 'react';
import { Eye, Github, Check } from 'lucide-react';
import ProjectModal from './ProjectModal';
import TechIcon from './TechIcon';
import { useAudio } from '../context/AudioContext';

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [activeModalProject, setActiveModalProject] = useState(null);
  const { playSound } = useAudio();

  const projectMap = {
    'resume-analyzer': {
      id: 'resume-analyzer',
      category: 'ai',
      title: 'AI Resume Weakness Analyzer',
      image: 'images/projects/resume-analyzer.jpg',
      description: 'An intelligent NLP tool that evaluates resumes against job descriptions, pinpoints formatting weaknesses, detects missing keywords, and provides AI-generated improvement suggestions.',
      features: [
        'Resume scoring & ATS compatibility',
        'Weak phrase & action verb detector',
        'Missing skill gap analysis'
      ],
      modalFeatures: [
        'Real-time Resume & Job Description Compatibility Scoring',
        'NLP-driven Weak Phrase & Action Verb Detector',
        'Missing Skill Gap Analysis & Keyword Optimization',
        'Interactive Streamlit UI Dashboard with Detailed Recommendations'
      ],
      tech: ['Python', 'Streamlit', 'NLP', 'PDF/DOCX', 'ATS']
    },
    'study-planner': {
      id: 'study-planner',
      category: 'web',
      title: 'Smart Study Planner',
      image: 'images/projects/study-planner.jpg',
      description: 'A modern web platform for students offering automated task scheduling, personalized AI career counseling insights, tailored course suggestions, and interactive goal dashboards.',
      features: [
        'AI Study Planner & Task Scheduling',
        'Career Counselling & Skill Guidance',
        'Automated Course Recommendations'
      ],
      modalFeatures: [
        'Automated AI Study Scheduling & Task Management',
        'Personalized Career Path & Skill Recommendations',
        'Interactive Student Analytics Dashboard',
        'Course Catalog & Resource Tracking'
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express', 'MongoDB']
    }
  };

  const projectsList = Object.values(projectMap);
  const filteredProjects = filter === 'all'
    ? projectsList
    : projectsList.filter(p => p.category === filter);

  const handleFilterClick = (cat) => {
    playSound('click');
    setFilter(cat);
  };

  const openDemoModal = (projectId) => {
    playSound('click');
    setActiveModalProject(projectMap[projectId]);
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header reveal active">
          <span className="section-tag">Portfolio Work</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">Real-world applications combining artificial intelligence and web technologies.</p>
        </div>

        {/* Project Filter Buttons */}
        <div className="project-filters reveal active">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => handleFilterClick('all')}
          >
            All Projects
          </button>
          <button
            className={`filter-btn ${filter === 'ai' ? 'active' : ''}`}
            onClick={() => handleFilterClick('ai')}
          >
            AI & Machine Learning
          </button>
          <button
            className={`filter-btn ${filter === 'web' ? 'active' : ''}`}
            onClick={() => handleFilterClick('web')}
          >
            Full-Stack Web
          </button>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((p) => (
            <div
              key={p.id}
              className="glass-card project-card reveal-left active tilt-card"
              data-category={p.category}
            >
              <div className="project-image-container">
                <img src={p.image} alt={p.title} />
                <div className="project-overlay">
                  <button
                    className="btn btn-sm btn-primary btn-demo-modal"
                    onClick={() => openDemoModal(p.id)}
                  >
                    <Eye size={15} /> Live Demo
                  </button>
                  <a
                    href="https://github.com/yalini11"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-secondary"
                    onClick={() => playSound('click')}
                  >
                    <Github size={15} /> GitHub
                  </a>
                </div>
              </div>

              <div className="project-details">
                <h3 className="project-title">{p.title}</h3>
                <p className="project-description">{p.description}</p>

                <ul className="project-features">
                  {p.features.map((feat, idx) => (
                    <li key={idx}>
                      <Check size={14} style={{ color: 'var(--color-primary)', display: 'inline', marginRight: '0.4rem' }} />
                      {feat}
                    </li>
                  ))}
                </ul>

                <div className="tech-tags" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {p.tech.map((t, idx) => (
                    <span className="tech-tag" key={idx} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                      <TechIcon name={t} size={14} />
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProjectModal
        project={activeModalProject ? { ...activeModalProject, features: activeModalProject.modalFeatures } : null}
        isOpen={!!activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
