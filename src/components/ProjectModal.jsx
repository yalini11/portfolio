import React from 'react';
import { X, CheckCircle2, ExternalLink } from 'lucide-react';
import TechIcon from './TechIcon';
import { useAudio } from '../context/AudioContext';

export default function ProjectModal({ project, isOpen, onClose }) {
  const { playSound } = useAudio();

  if (!isOpen || !project) return null;

  const handleClose = () => {
    playSound('click');
    onClose();
  };

  return (
    <div
      id="project-modal"
      className="project-modal active"
      onClick={handleClose}
      style={{
        display: 'flex',
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.6)',
        backdropFilter: 'blur(8px)',
        zIndex: 10002,
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem'
      }}
    >
      <div
        className="glass-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '540px',
          padding: '1.5rem',
          position: 'relative'
        }}
      >
        <button
          onClick={handleClose}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            background: 'none',
            border: 'none',
            fontSize: '1.3rem',
            cursor: 'pointer',
            color: 'var(--text-muted)'
          }}
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        <h3 style={{ fontSize: '1.3rem', marginBottom: '0.75rem' }}>{project.title}</h3>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.88rem' }}>
          {project.description}
        </p>

        <h5 style={{ marginBottom: '0.4rem', fontSize: '0.85rem' }}>Key Features:</h5>
        <ul className="project-features" style={{ marginBottom: '1rem' }}>
          {project.features.map((feat, idx) => (
            <li key={idx} style={{ marginBottom: '0.3rem', fontSize: '0.85rem' }}>
              <CheckCircle2 size={14} style={{ color: 'var(--color-primary)', display: 'inline', marginRight: '0.4rem' }} />
              {feat}
            </li>
          ))}
        </ul>

        <h5 style={{ marginBottom: '0.4rem', fontSize: '0.85rem' }}>Tech Stack:</h5>
        <div className="tech-tags" style={{ marginBottom: '1.25rem', display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {project.tech.map((t, idx) => (
            <span className="tech-tag" key={idx} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <TechIcon name={t} size={15} />
              {t}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <a
            href="https://github.com/yalini11"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm btn-primary"
            onClick={() => playSound('click')}
          >
            <ExternalLink size={15} /> Launch Live App
          </a>
        </div>
      </div>
    </div>
  );
}
