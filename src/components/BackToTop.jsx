import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { useAudio } from '../context/AudioContext';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { playSound } = useAudio();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    playSound('click');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      id="back-to-top"
      className={`back-to-top ${visible ? 'active' : ''}`}
      onClick={scrollToTop}
      aria-label="Back to Top"
      style={{
        display: visible ? 'flex' : 'none',
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        width: '42px',
        height: '42px',
        borderRadius: '50%',
        background: 'var(--color-primary)',
        color: '#ffffff',
        border: 'none',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        boxShadow: 'var(--card-shadow)',
        zIndex: 999
      }}
    >
      <ArrowUp size={20} />
    </button>
  );
}
