import React, { useEffect, useRef } from 'react';

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            const statCounters = entry.target.querySelectorAll('.stat-number');
            statCounters.forEach((counter) => {
              if (!counter.classList.contains('counted')) {
                counter.classList.add('counted');
                animateCounter(counter);
              }
            });
          }
        });
      },
      { threshold: 0.15 }
    );

    const reveals = sectionEl.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    reveals.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const animateCounter = (el) => {
    const targetStr = el.getAttribute('data-target');
    const target = parseFloat(targetStr);
    if (isNaN(target)) return;

    const isDecimal = targetStr.includes('.');
    const duration = 1800;
    const startTime = performance.now();

    function updateCount(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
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
  };

  return (
    <section id="about" className="section" ref={sectionRef}>
      <div className="container">
        <div className="section-header reveal active">
          <span className="section-tag">About Me</span>
          <h2 className="section-title">Driven by Curiosity & Data</h2>
          <p className="section-subtitle">Bridging theoretical machine learning algorithms with scalable web solutions.</p>
        </div>

        <div className="about-grid">
          {/* Left Window Illustration */}
          <div className="about-illustration reveal-left active">
            <div className="illustration-header">
              <div className="window-dot dot-red" />
              <div className="window-dot dot-yellow" />
              <div className="window-dot dot-green" />
            </div>

            <div className="code-snippet">
              <span className="code-keyword">const</span> developer = &#123;<br />
              &nbsp;&nbsp;name: <span className="code-string">'Yalini T'</span>,<br />
              &nbsp;&nbsp;degree: <span class="code-string">'B.Tech AI & DS'</span>,<br />
              &nbsp;&nbsp;college: <span class="code-string">'Dr. Mahalingam College of Engg & Tech'</span>,<br />
              &nbsp;&nbsp;passions: [<span class="code-string">'AI/ML'</span>, <span class="code-string">'Web Apps'</span>, <span class="code-string">'Data Science'</span>],<br />
              &nbsp;&nbsp;status: <span class="code-string">'Ready for Internship Opportunities'</span>,<br />
              &nbsp;&nbsp;buildIntelligentApp: <span className="code-keyword">function</span>() &#123;<br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="code-keyword">return</span> <span class="code-string">'Transforming raw data into smart user experiences'</span>;<br />
              &nbsp;&nbsp;&#125;<br />
              &#125;;
            </div>
          </div>

          {/* Right Content & Stats */}
          <div className="about-content reveal-right active">
            <p className="about-text">
              I am an Artificial Intelligence & Data Science undergraduate at Dr. Mahalingam College of Engineering and Technology with a strong academic foundation (CGPA: 8.2). I am deeply passionate about engineering intelligent web software, building machine learning models, and turning complex data into intuitive, human-centered applications.
            </p>
            <p className="about-text">
              With experience in Data Science internship tasks and modern web stacks, I enjoy taking projects from raw concept to full deployment with high standards for performance and design elegance.
            </p>

            {/* Animated Statistics Cards */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number" data-target="2+">0</div>
                <div className="stat-label">Projects</div>
              </div>
              <div className="stat-card">
                <div className="stat-number" data-target="1">0</div>
                <div className="stat-label">Internship</div>
              </div>
              <div className="stat-card">
                <div className="stat-number" data-target="2+">0</div>
                <div className="stat-label">Certifications</div>
              </div>
              <div className="stat-card">
                <div className="stat-number" data-target="8.2">0</div>
                <div className="stat-label">CGPA</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
