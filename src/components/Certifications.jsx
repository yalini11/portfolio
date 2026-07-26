import React, { useEffect, useRef } from 'react';
import { MessageSquare, Trophy } from 'lucide-react';
import TechIcon from './TechIcon';
import { useAudio } from '../context/AudioContext';

export default function Certifications() {
  const canvasRef = useRef(null);
  const cardRef = useRef(null);
  const { playSound } = useAudio();

  useEffect(() => {
    const card = cardRef.current;
    const canvas = canvasRef.current;
    if (!card || !canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animFrameId;

    const resizeCanvas = () => {
      canvas.width = card.offsetWidth;
      canvas.height = card.offsetHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const createConfetti = () => {
      particles = [];
      const colors = ['#2563EB', '#7C3AED', '#06B6D4', '#10B981', '#F59E0B'];
      for (let i = 0; i < 40; i++) {
        particles.push({
          x: canvas.width / 2,
          y: canvas.height / 2,
          vx: (Math.random() - 0.5) * 12,
          vy: (Math.random() - 0.5) * 12 - 2,
          size: Math.random() * 6 + 3,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * 360,
          vRot: (Math.random() - 0.5) * 10,
          opacity: 1
        });
      }
    };

    const animateConfetti = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let activeParticles = 0;

      for (let p of particles) {
        if (p.opacity > 0) {
          activeParticles++;
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.2; // Gravity
          p.rotation += p.vRot;
          p.opacity -= 0.015;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.max(0, p.opacity);
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
          ctx.restore();
        }
      }

      if (activeParticles > 0) {
        animFrameId = requestAnimationFrame(animateConfetti);
      }
    };

    const triggerConfetti = () => {
      createConfetti();
      cancelAnimationFrame(animFrameId);
      animateConfetti();
    };

    card.addEventListener('mouseenter', triggerConfetti);
    card.addEventListener('click', triggerConfetti);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      card.removeEventListener('mouseenter', triggerConfetti);
      card.removeEventListener('click', triggerConfetti);
      cancelAnimationFrame(animFrameId);
    };
  }, []);

  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className="section-header reveal active">
          <span className="section-tag">Recognitions</span>
          <h2 className="section-title">Certifications & Achievements</h2>
          <p className="section-subtitle">Continuous learning credentials and competition achievements.</p>
        </div>

        <div className="certifications-grid">
          <div className="glass-card cert-card reveal-left active">
            <div className="cert-icon cert-icon-python">
              <TechIcon name="Python" size={32} />
            </div>
            <div className="cert-info">
              <h3>Python for Data Science</h3>
              <div className="cert-issuer">NPTEL Certification</div>
              <div className="cert-date">Certified Credential</div>
            </div>
          </div>

          <div className="glass-card cert-card reveal-right active">
            <div className="cert-icon cert-icon-comm">
              <MessageSquare size={26} color="#7C3AED" />
            </div>
            <div className="cert-info">
              <h3>Communication Skills</h3>
              <div className="cert-issuer">NPTEL Certification</div>
              <div className="cert-date">Certified Credential</div>
            </div>
          </div>
        </div>

        {/* Interactive Achievement Card with Hover Confetti */}
        <div
          id="codeclash-card"
          ref={cardRef}
          className="glass-card achievement-card reveal-zoom active"
          onClick={() => playSound('success')}
        >
          <canvas ref={canvasRef} id="confetti-canvas" />
          <div className="achievement-badge-icon">
            <Trophy size={28} color="#D97706" fill="#F59E0B" />
          </div>
          <span className="section-tag" style={{ marginBottom: '0.5rem', position: 'relative', zIndex: 2 }}>Winner Award</span>
          <h3 style={{ fontSize: '1.35rem', marginBottom: '0.4rem', position: 'relative', zIndex: 2, textAlign: 'center' }}>
            CodeClash Coding Competition
          </h3>
          <p style={{ color: 'var(--text-muted)', maxWidth: '520px', margin: '0 auto 0.75rem auto', fontSize: '0.88rem', position: 'relative', zIndex: 2, textAlign: 'center' }}>
            Secured 1st Place in the CodeClash Coding Competition by solving complex algorithmic logic and data structure challenges under time constraints.
          </p>
          <div style={{ fontSize: '0.8rem', color: 'var(--color-primary)', fontWeight: 600, position: 'relative', zIndex: 2, textAlign: 'center' }}>
            ✨ Hover or click card to celebrate!
          </div>
        </div>
      </div>
    </section>
  );
}
