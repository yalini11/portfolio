import React, { useEffect, useRef } from 'react';
import { Download, FolderKanban, Mail, Sparkles, Award, Code2 } from 'lucide-react';
import { useAudio } from '../context/AudioContext';

export default function Hero() {
  const canvasRef = useRef(null);
  const typingRef = useRef(null);
  const { playSound } = useAudio();

  // 1. Dynamic Typing effect
  useEffect(() => {
    const phrases = [
      'AI & Data Science Undergrad',
      'Machine Learning Engineer',
      'Full-Stack Web Developer',
      'Intelligent Systems Builder'
    ];

    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let timerId;

    function type() {
      if (!typingRef.current) return;
      const currentPhrase = phrases[phraseIdx];

      if (isDeleting) {
        typingRef.current.textContent = currentPhrase.substring(0, charIdx - 1);
        charIdx--;
      } else {
        typingRef.current.textContent = currentPhrase.substring(0, charIdx + 1);
        charIdx++;
      }

      let speed = isDeleting ? 35 : 80;

      if (!isDeleting && charIdx === currentPhrase.length) {
        isDeleting = true;
        speed = 2200;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        speed = 400;
      }

      timerId = setTimeout(type, speed);
    }

    type();
    return () => clearTimeout(timerId);
  }, []);

  // 2. High-contrast particle network canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    const numParticles = 65;
    let mouse = { x: null, y: null, radius: 150 };
    let animFrameId;

    const resize = () => {
      if (canvas.parentElement) {
        canvas.width = canvas.parentElement.offsetWidth;
        canvas.height = canvas.parentElement.offsetHeight;
      }
    };
    resize();

    particles = [];
    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2.2 + 1,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        color: i % 3 === 0 ? 'rgba(56, 189, 248, 0.6)' : i % 3 === 1 ? 'rgba(168, 85, 247, 0.6)' : 'rgba(96, 165, 250, 0.5)'
      });
    }

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const onMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseleave', onMouseLeave);

    const animate = () => {
      animFrameId = requestAnimationFrame(animate);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        let p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        if (mouse.x !== null && mouse.y !== null) {
          let dx = mouse.x - p.x;
          let dy = mouse.y - p.y;
          let dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            let force = (mouse.radius - dist) / mouse.radius;
            p.x -= (dx / dist) * force * 3.5;
            p.y -= (dy / dist) * force * 3.5;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          let p2 = particles[j];
          let dx = p.x - p2.x;
          let dy = p.y - p2.y;
          let dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(168, 85, 247, ${0.18 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(animFrameId);
    };
  }, []);

  return (
    <section id="hero" className="hero-section dark-hero">
      <canvas ref={canvasRef} id="particles-canvas" className="hero-bg-canvas" />
      <div className="blob blob-1-dark" />
      <div className="blob blob-2-dark" />
      <div className="blob blob-3-dark" />

      <div className="container">
        <div className="hero-wrapper reveal-zoom active">
          {/* Glass Status Badge */}
          <div className="hero-badge hero-badge-dark">
            <span className="status-dot status-dot-emerald" />
            <span>Available for Internship & Technical Roles</span>
          </div>

          {/* Main Title */}
          <h1 className="hero-title hero-title-dark">
            Hi, I'm <span className="hero-name-gradient">Yalini T</span>
          </h1>

          {/* Dynamic Subtitle */}
          <div className="hero-subtitle-pill">
            <span className="prompt-symbol">&gt;</span>
            <span ref={typingRef} className="typing-text-dark" />
          </div>

          {/* Description */}
          <p className="hero-description hero-description-dark">
            Artificial Intelligence & Data Science student at Dr. Mahalingam College of Engineering and Technology. Dedicated to building high-performance web platforms, predictive ML models, and intelligent user experiences.
          </p>

          {/* CTAs */}
          <div className="hero-buttons">
            <a
              href="assets/resume.pdf"
              download
              className="btn btn-hero-primary magnetic-btn"
              onClick={() => playSound('click')}
            >
              <Download size={18} /> Download Resume
            </a>
            <a
              href="#projects"
              className="btn btn-hero-secondary magnetic-btn"
              onClick={() => playSound('click')}
            >
              <FolderKanban size={18} /> View Projects
            </a>
          </div>

          {/* Social Links Bar */}
          <div className="hero-social-bar hero-social-bar-dark">
            <a
              href="https://github.com/yalini11"
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill social-pill-dark"
              aria-label="GitHub"
              onClick={() => playSound('click')}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/yalini-tamilselvan-423b482a2"
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill social-pill-dark"
              aria-label="LinkedIn"
              onClick={() => playSound('click')}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
              </svg>
              <span>LinkedIn</span>
            </a>

            <a
              href="mailto:yalinitamilselvan@gmail.com"
              className="social-pill social-pill-dark"
              aria-label="Email"
              onClick={() => playSound('click')}
            >
              <Mail size={16} />
              <span>Email</span>
            </a>
          </div>

          {/* Quick Highlight Chips */}
          <div className="hero-highlights">
            <div className="highlight-chip">
              <Award size={14} style={{ color: '#38BDF8' }} />
              <span>8.2 CGPA</span>
            </div>
            <div className="highlight-chip">
              <Sparkles size={14} style={{ color: '#A855F7' }} />
              <span>AI & ML Prototyping</span>
            </div>
            <div className="highlight-chip">
              <Code2 size={14} style={{ color: '#34D399' }} />
              <span>Full-Stack Development</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
