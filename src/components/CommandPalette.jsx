import React, { useState, useEffect } from 'react';
import { Search, Home, User, Code, Folder, Mail, Download } from 'lucide-react';
import { useAudio } from '../context/AudioContext';

export default function CommandPalette({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { playSound } = useAudio();

  const items = [
    { id: 'hero', title: 'Go to Home', icon: Home, type: 'Section', action: () => scrollTo('#hero') },
    { id: 'about', title: 'About Me', icon: User, type: 'Section', action: () => scrollTo('#about') },
    { id: 'skills', title: 'Technical Skills', icon: Code, type: 'Section', action: () => scrollTo('#skills') },
    { id: 'projects', title: 'Featured Projects', icon: Folder, type: 'Section', action: () => scrollTo('#projects') },
    { id: 'contact', title: 'Contact Me', icon: Mail, type: 'Section', action: () => scrollTo('#contact') },
    { id: 'resume', title: 'Download Resume PDF', icon: Download, type: 'Download', action: () => { downloadResume(); } }
  ];

  const filteredItems = items.filter(item =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const scrollTo = (hash) => {
    playSound('click');
    onClose();
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const downloadResume = () => {
    playSound('click');
    onClose();
    const link = document.createElement('a');
    link.href = 'assets/resume.pdf';
    link.download = 'resume.pdf';
    link.click();
  };

  const handleKeyDown = (e) => {
    if (!isOpen) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % (filteredItems.length || 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filteredItems.length) % (filteredItems.length || 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        filteredItems[selectedIndex].action();
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="cmd-palette-backdrop active"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(6px)',
        zIndex: 10003,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: '15vh'
      }}
    >
      <div
        className="cmd-palette-modal"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '540px',
          background: 'var(--card-solid)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-color)',
          boxShadow: 'var(--hover-shadow)',
          overflow: 'hidden'
        }}
      >
        <div className="cmd-input-wrapper">
          <Search size={18} style={{ color: 'var(--text-muted)' }} />
          <input
            type="text"
            className="cmd-input"
            placeholder="Type a command or section name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
          <span className="cmd-kbd">ESC</span>
        </div>

        <ul className="cmd-results" style={{ maxHeight: '320px', overflowY: 'auto' }}>
          {filteredItems.length === 0 ? (
            <li style={{ padding: '1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              No results found
            </li>
          ) : (
            filteredItems.map((item, idx) => {
              const IconComp = item.icon;
              const isSelected = idx === selectedIndex;
              return (
                <li
                  key={item.id}
                  className={`cmd-item ${isSelected ? 'selected' : ''}`}
                  onClick={() => item.action()}
                  onMouseEnter={() => setSelectedIndex(idx)}
                >
                  <div className="cmd-item-left">
                    <IconComp size={16} />
                    <span>{item.title}</span>
                  </div>
                  <span className="cmd-kbd">{item.type}</span>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
