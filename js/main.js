/* ==========================================================================
   YALINI T - MAIN APPLICATION CONTROLLER
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initThemeToggle();
  initNavigation();
  initProjectModals();
  initContactForm();
  initBackToTop();
  initCommandPalette();
  initProjectFilters();
  initAudioEffects();
});

/* 1. Preloader Hide */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.style.opacity = '0';
      preloader.style.visibility = 'hidden';
    }, 400);
  });
}

/* 2. Dark / Light Theme Toggle & Persistence */
function initThemeToggle() {
  const themeBtn = document.getElementById('theme-toggle');
  if (!themeBtn) return;

  const currentTheme = localStorage.getItem('portfolio-theme') || 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme);

  themeBtn.addEventListener('click', () => {
    const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
    updateThemeIcon(theme);
  });
}

function updateThemeIcon(theme) {
  const themeBtn = document.getElementById('theme-toggle');
  if (!themeBtn) return;
  if (theme === 'dark') {
    themeBtn.innerHTML = '<i data-lucide="sun"></i>';
  } else {
    themeBtn.innerHTML = '<i data-lucide="moon"></i>';
  }
  if (window.lucide) lucide.createIcons();
}

/* 3. Sticky Navbar & Active Section Highlighting */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Scroll shadow logic
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Highlight current section link
    let scrollY = window.pageYOffset;
    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');
      
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  // Mobile hamburger menu toggle
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }
}

/* 4. Project Modal Handler */
function initProjectModals() {
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  if (!modal) return;

  const projectDetailsMap = {
    'resume-analyzer': {
      title: 'AI Resume Weakness Analyzer',
      tech: ['Python', 'Streamlit', 'NLP', 'PDF/DOCX Parser', 'ATS Engine'],
      description: 'An intelligent AI-powered web application that analyzes resume documents against Job Descriptions, detects weak phrasing, pinpoints missing keywords, evaluates ATS compliance, and generates actionable improvements.',
      features: [
        'Real-time Resume & Job Description Compatibility Scoring',
        'NLP-driven Weak Phrase & Action Verb Detector',
        'Missing Skill Gap Analysis & Keyword Optimization',
        'Interactive Streamlit UI Dashboard with Detailed Recommendations'
      ]
    },
    'study-planner': {
      title: 'Smart Study Planner',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express', 'MongoDB'],
      description: 'A comprehensive study management and career recommendation platform that creates personalized AI study schedules, offers career path counseling, recommends tailored courses, and tracks progress.',
      features: [
        'Automated AI Study Scheduling & Task Management',
        'Personalized Career Path & Skill Recommendations',
        'Interactive Student Analytics Dashboard',
        'Course Catalog & Resource Tracking'
      ]
    }
  };

  const demoButtons = document.querySelectorAll('.btn-demo-modal');
  demoButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projectId = btn.getAttribute('data-project');
      const project = projectDetailsMap[projectId];
      if (!project) return;

      document.getElementById('modal-title').textContent = project.title;
      document.getElementById('modal-description').textContent = project.description;
      
      const iconMap = {
        'Python': '<i class="devicon-python-plain colored"></i>',
        'Streamlit': '<i class="devicon-streamlit-plain colored"></i>',
        'HTML5': '<i class="devicon-html5-plain colored"></i>',
        'CSS3': '<i class="devicon-css3-plain colored"></i>',
        'JavaScript': '<i class="devicon-javascript-plain colored"></i>',
        'Node.js': '<i class="devicon-nodejs-plain colored"></i>',
        'Express': '<i class="devicon-express-original colored"></i>',
        'MongoDB': '<i class="devicon-mongodb-plain colored"></i>',
      };
      const techContainer = document.getElementById('modal-tech');
      techContainer.innerHTML = project.tech.map(t => `<span class="tech-tag">${iconMap[t] || ''} ${t}</span>`).join('');

      const featureContainer = document.getElementById('modal-features');
      featureContainer.innerHTML = project.features.map(f => `<li><i data-lucide="check-circle-2"></i> ${f}</li>`).join('');

      modal.style.display = 'flex';
      setTimeout(() => modal.classList.add('active'), 10);
      if (window.lucide) lucide.createIcons();
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', () => {
      modal.classList.remove('active');
      setTimeout(() => modal.style.display = 'none', 300);
    });
  }

  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
      setTimeout(() => modal.style.display = 'none', 300);
    }
  });
}

/* 5. Contact Form Handler with Validation */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusMsg = document.getElementById('form-status');
  if (!form || !statusMsg) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const subject = document.getElementById('contact-subject').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !email || !subject || !message) {
      statusMsg.className = 'form-status error';
      statusMsg.textContent = 'Please fill out all fields.';
      statusMsg.style.display = 'block';
      return;
    }

    // Submit Simulation
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Sending Message...';

    setTimeout(() => {
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      statusMsg.className = 'form-status success';
      statusMsg.textContent = 'Thank you, Yalini T has received your message!';
      statusMsg.style.display = 'block';

      setTimeout(() => statusMsg.style.display = 'none', 5000);
    }, 1200);
  });
}

/* 6. Back-to-Top Button */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* 7. Command Palette (Ctrl + K) & Instant Navigation */
function initCommandPalette() {
  const paletteBtn = document.getElementById('cmd-palette-btn');
  const palette = document.getElementById('cmd-palette');
  const input = document.getElementById('cmd-input');
  const items = document.querySelectorAll('.cmd-item');
  if (!palette || !input) return;

  function openPalette() {
    palette.classList.add('active');
    input.value = '';
    filterCmdItems('');
    setTimeout(() => input.focus(), 50);
  }

  function closePalette() {
    palette.classList.remove('active');
  }

  if (paletteBtn) paletteBtn.addEventListener('click', openPalette);

  // Ctrl+K / Cmd+K keyboard shortcut
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (palette.classList.contains('active')) {
        closePalette();
      } else {
        openPalette();
      }
    } else if (e.key === 'Escape' && palette.classList.contains('active')) {
      closePalette();
    }
  });

  // Close on backdrop click
  palette.addEventListener('click', (e) => {
    if (e.target === palette) closePalette();
  });

  // Search filtering
  input.addEventListener('input', (e) => {
    filterCmdItems(e.target.value.toLowerCase().trim());
  });

  function filterCmdItems(query) {
    items.forEach((item, index) => {
      const text = item.textContent.toLowerCase();
      if (!query || text.includes(query)) {
        item.style.display = 'flex';
      } else {
        item.style.display = 'none';
      }
    });
  }

  // Click action on items
  items.forEach(item => {
    item.addEventListener('click', () => {
      executeCmdItem(item);
    });
  });

  function executeCmdItem(item) {
    const action = item.getAttribute('data-action');
    const target = item.getAttribute('data-target');
    closePalette();

    playClickSound();

    if (action === 'nav' && target) {
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (action === 'theme') {
      const themeBtn = document.getElementById('theme-toggle');
      if (themeBtn) themeBtn.click();
    } else if (action === 'resume') {
      const resumeLink = document.querySelector('a[href*="resume"]');
      if (resumeLink) resumeLink.click();
    }
  }
}

/* 8. Project Category Filtering Logic */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      playClickSound();
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.92)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });
}

/* 9. Synthesized Web Audio API Sound FX */
let audioCtx = null;
let isMuted = localStorage.getItem('portfolio-muted') === 'true';

function initAudioEffects() {
  const audioBtn = document.getElementById('audio-toggle');
  if (!audioBtn) return;

  if (isMuted) audioBtn.classList.add('muted');

  audioBtn.addEventListener('click', () => {
    isMuted = !isMuted;
    localStorage.setItem('portfolio-muted', isMuted);
    audioBtn.classList.toggle('muted', isMuted);
    if (!isMuted) playClickSound(600, 0.04);
  });
}

function playClickSound(freq = 440, duration = 0.03) {
  if (isMuted) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq / 2, audioCtx.currentTime + duration);

    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {
    // Graceful fallback if Web Audio is restricted
  }
}

/* 10. Toast Notification System */
function showToast(message) {
  const toast = document.getElementById('toast-notification');
  const msgEl = document.getElementById('toast-message');
  if (!toast || !msgEl) return;

  msgEl.textContent = message;
  toast.classList.add('active');

  setTimeout(() => {
    toast.classList.remove('active');
  }, 2800);
}

