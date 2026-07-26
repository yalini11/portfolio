import React from 'react';
import { Mail, Phone } from 'lucide-react';
import TechIcon from './TechIcon';
import { useAudio } from '../context/AudioContext';

export default function Footer() {
  const { playSound } = useAudio();

  const handleLinkClick = (id) => {
    playSound('click');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a
              href="#hero"
              className="nav-logo"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('hero');
              }}
            >
              <span>Yalini T</span>
            </a>
            <p>
              Artificial Intelligence & Data Science student dedicated to creating intelligent software and human-friendly web applications.
            </p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#hero" onClick={(e) => { e.preventDefault(); handleLinkClick('hero'); }}>Home</a></li>
              <li><a href="#about" onClick={(e) => { e.preventDefault(); handleLinkClick('about'); }}>About</a></li>
              <li><a href="#skills" onClick={(e) => { e.preventDefault(); handleLinkClick('skills'); }}>Skills</a></li>
              <li><a href="#projects" onClick={(e) => { e.preventDefault(); handleLinkClick('projects'); }}>Projects</a></li>
              <li><a href="#contact" onClick={(e) => { e.preventDefault(); handleLinkClick('contact'); }}>Contact</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Connect Socials</h4>
            <div className="footer-social-buttons">
              <a
                href="https://github.com/yalini11"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-secondary footer-social-btn social-github"
                onClick={() => playSound('click')}
              >
                <TechIcon name="github" size={16} /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/yalini-tamilselvan-423b482a2"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-secondary footer-social-btn social-linkedin"
                onClick={() => playSound('click')}
              >
                <TechIcon name="linkedin" size={16} /> LinkedIn
              </a>
              <a
                href="mailto:yalinitamilselvan@gmail.com"
                className="btn btn-sm btn-secondary footer-social-btn social-email"
                onClick={() => playSound('click')}
              >
                <Mail size={15} className="social-icon-svg" /> Email
              </a>
              <a
                href="tel:+917904063219"
                className="btn btn-sm btn-secondary footer-social-btn social-phone"
                onClick={() => playSound('click')}
              >
                <Phone size={15} className="social-icon-svg" /> Phone
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            &copy; 2026 Yalini T. All rights reserved. Designed with Apple, Linear & Vercel aesthetics.
          </div>
        </div>
      </div>
    </footer>
  );
}
