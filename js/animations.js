/* ==========================================================================
   YALINI T - INTERACTIVE ANIMATIONS & EFFECTS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTypingEffect();
  initScrollProgress();
  initScrollReveals();
  initMagneticButtons();
  initRippleEffect();
  initConfettiAchievement();
});

/* 1. Typing Effect for Hero Subtitle */
function initTypingEffect() {
  const typingElement = document.getElementById('typing-text');
  if (!typingElement) return;

  const phrases = [
    'AI & Data Science Student',
    'Machine Learning Enthusiast',
    'Software & Web Application Developer',
    'Intelligent Systems Builder'
  ];

  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentPhrase = phrases[phraseIdx];

    if (isDeleting) {
      typingElement.textContent = currentPhrase.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 40;
    } else {
      typingElement.textContent = currentPhrase.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 90;
    }

    if (!isDeleting && charIdx === currentPhrase.length) {
      isDeleting = true;
      typingSpeed = 2000; // Pause at end of phrase
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      typingSpeed = 400;
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* 2. Top Window Scroll Progress Bar */
function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + '%';
  });
}

/* 3. Intersection Observer for AOS Scroll Reveals & Skill Bars */
function initScrollReveals() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-zoom');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');

        // Trigger skill progress bars if inside a revealed skill section
        const skillBars = entry.target.querySelectorAll('.skill-progress-fill');
        skillBars.forEach(bar => {
          const targetWidth = bar.getAttribute('data-width');
          if (targetWidth) bar.style.width = targetWidth;
        });

        // Trigger numerical count up if inside stats
        const statCounters = entry.target.querySelectorAll('.stat-number');
        statCounters.forEach(counter => {
          if (!counter.classList.contains('counted')) {
            counter.classList.add('counted');
            animateCounter(counter);
          }
        });
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => revealObserver.observe(el));
}

/* Counter Animation Function */
function animateCounter(el) {
  const targetStr = el.getAttribute('data-target');
  const target = parseFloat(targetStr);
  if (isNaN(target)) return;

  const isDecimal = targetStr.includes('.');
  const duration = 1800;
  const startTime = performance.now();

  function updateCount(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Ease out cubic
    const easeProgress = 1 - Math.pow(1 - progress, 3);
    const currentVal = easeProgress * target;

    if (isDecimal) {
      el.textContent = currentVal.toFixed(1);
    } else {
      el.textContent = Math.floor(currentVal) + (targetStr.includes('+') ? '+' : '');
    }

    if (progress < 1) {
      requestAnimationFrame(updateCount);
    } else {
      el.textContent = targetStr;
    }
  }

  requestAnimationFrame(updateCount);
}

/* 4. Magnetic Button Physics Effect */
function initMagneticButtons() {
  const magneticBtns = document.querySelectorAll('.magnetic-btn');

  magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0px, 0px)';
    });
  });
}

/* 6. Click Ripple Effect */
function initRippleEffect() {
  const rippleBtns = document.querySelectorAll('.btn');

  rippleBtns.forEach(btn => {
    btn.addEventListener('click', function (e) {
      const x = e.clientX - e.target.getBoundingClientRect().left;
      const y = e.clientY - e.target.getBoundingClientRect().top;

      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

/* 7. Canvas Confetti Effect for CodeClash Award Card */
function initConfettiAchievement() {
  const achievementCard = document.getElementById('codeclash-card');
  const canvas = document.getElementById('confetti-canvas');
  if (!achievementCard || !canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animating = false;

  function resizeCanvas() {
    canvas.width = achievementCard.offsetWidth;
    canvas.height = achievementCard.offsetHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  function createConfetti() {
    particles = [];
    const colors = ['#2563EB', '#7C3AED', '#06B6D4', '#10B981', '#F59E0B'];
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        vx: (Math.random() - 0.5) * 12,
        vy: (Math.random() - 0.8) * 10,
        radius: Math.random() * 5 + 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        alpha: 1
      });
    }
  }

  function renderConfetti() {
    if (!animating) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let activeParticles = 0;
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.25; // Gravity
      p.alpha -= 0.015;

      if (p.alpha > 0) {
        activeParticles++;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    });

    if (activeParticles > 0) {
      requestAnimationFrame(renderConfetti);
    } else {
      animating = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  achievementCard.addEventListener('mouseenter', () => {
    resizeCanvas();
    createConfetti();
    if (!animating) {
      animating = true;
      renderConfetti();
    }
  });

  achievementCard.addEventListener('click', () => {
    resizeCanvas();
    createConfetti();
    if (!animating) {
      animating = true;
      renderConfetti();
    }
  });
}

/* 8. Custom Physics Spring Trailing Cursor (Desktop) */
document.addEventListener('DOMContentLoaded', () => {
  initCustomCursor();
  initTiltCards();
});

function initCustomCursor() {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  // Disable on mobile/touch devices
  if (matchMedia('(pointer: coarse)').matches) {
    dot.style.display = 'none';
    ring.style.display = 'none';
    return;
  }

  let mouseX = -100, mouseY = -100;
  let ringX = -100, ringY = -100;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  });

  function renderCursor() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    requestAnimationFrame(renderCursor);
  }
  renderCursor();

  // Hover states for interactive elements
  const hoverables = document.querySelectorAll('a, button, input, textarea, .glass-card, .social-pill, .filter-btn');
  hoverables.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

/* 9. 3D Physics Tilt Effect for Cards */
function initTiltCards() {
  const tiltCards = document.querySelectorAll('.tilt-card, .skill-category-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 16;
      const rotateY = (centerX - x) / 16;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

