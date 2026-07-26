# Premium Personal Portfolio Website - Yalini T

A modern, high-performance, responsive personal portfolio website designed for **Yalini T** (B.Tech Artificial Intelligence & Data Science Student at Dr. Mahalingam College of Engineering and Technology).

Combining design elements inspired by **Apple, Linear, Vercel, Framer, and Google Material Design**, this portfolio delivers a sleek mid-light aesthetic with dark mode capabilities, soft glassmorphism, fluid micro-interactions, and custom particle background effects.

---

## 🎨 Key Features & Highlights

- **Design System**: Mid-light theme with custom CSS variables, glassmorphism, soft drop shadows, and Poppins font.
- **Dark Mode**: Persistent dark/light theme switcher storing user preference in `localStorage`.
- **Hero Section**:
  - Floating HTML5 Canvas Particle System (`particles.js`).
  - Animated profile photo inside a glowing gradient ring.
  - Subtitle with typing text effect.
  - Floating tech badge animations.
  - Quick action buttons with magnetic hover physics and click ripple effect.
- **About Section**:
  - Two-column layout featuring an interactive code window snippet.
  - Animated numerical statistics counters for Projects (2+), Internship (1), Certifications (2+), and CGPA (8.2).
- **Skills System**:
  - Categorized into Programming, Web Frontend, Backend, Database, Data Science Libraries, and Development Tools.
  - Hover gradient borders and scroll-triggered progress bars.
- **Experience & Education**:
  - Vertical glass timelines for B.Tech (AI & DS, CGPA 8.2), Higher Secondary (77%), SSLC, and Data Science Internship at Techvolt Software Pvt Ltd.
- **Featured Projects**:
  - *AI Resume Weakness Analyzer* (Python, Streamlit, NLP, ATS Scoring).
  - *Smart Study Planner* (HTML, CSS, JS, Node.js, Express, MongoDB).
  - Interactive Live Demo Modal dialog and GitHub links.
- **Certifications & Achievements**:
  - Certified badges for NPTEL Python for Data Science and Communication Skills.
  - Interactive **CodeClash Coding Competition** Winner card with celebratory canvas confetti.
- **Contact & Footer**:
  - Contact form with real-time field validation and toast notifications.
  - Location map placeholder & quick social connection links.
  - Floating Back-to-Top smooth scroll button.

---

## 📁 Directory Structure

```
portfolio/
├── index.html               # Main semantic HTML5 document with SEO & OpenGraph meta tags
├── css/
│   ├── style.css            # Base styles, CSS variables design system, typography, components
│   ├── animations.css       # Keyframes, scroll reveals, particle styles, hover effects
│   └── responsive.css       # Breakpoint media queries (1440px+, 1024px, 768px, 375px)
├── js/
│   ├── main.js              # Theme toggle, navbar, form handler, modal, back-to-top
│   ├── animations.js        # Typing effect, magnetic buttons, custom cursor, scroll progress, confetti
│   └── particles.js         # Canvas floating particles background system
├── images/
│   ├── profile.jpg          # Profile photo in gradient ring
│   ├── hero-bg.svg          # Background gradient mesh vector
│   └── projects/
│       ├── resume-analyzer.jpg # Project 1 mockup thumbnail
│       └── study-planner.jpg   # Project 2 mockup thumbnail
├── assets/
│   └── resume.pdf           # Downloadable sample resume document
└── README.md                # Project documentation
```

---

## 🚀 How to Run Locally

1. Simply double click `index.html` or open it in any modern browser (Chrome, Firefox, Edge, Safari).
2. Alternatively, serve via VS Code Live Server or python HTTP server:
   ```bash
   python -m http.server 8000
   ```
3. Open `http://localhost:8000` in your web browser.

---

## 🛠️ Built With

- **HTML5** - Semantic markup
- **CSS3** - Flexbox, CSS Grid, Glassmorphism, CSS Variables
- **Vanilla JavaScript (ES6+)** - Interactivity & Physics
- **Lucide Icons** - Crisp SVG Icon Library
- **Google Fonts** - Poppins & Fira Code
