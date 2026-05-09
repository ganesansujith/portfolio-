const CONTENT = {
  frontend: {
    badge: "Working on new projects",
    heroName: "Arya Kumar",
    heroTitle: "Frontend Developer",
    heroDesc: "I build fast, accessible, and beautiful web experiences. Specializing in javaScript , antigravity AI and figma UI systems — turning complex problems into elegant interfaces.",
    cta1: "View My Work",
    cta2: "Let's Talk",
    stat1: { num: "4+", label: "Years Coding" },
    stat2: { num: "30+", label: "Projects Shipped" },
    stat3: { num: "8", label: "Games Released" },
    cardName: "Sujith Ganesan",
    cardRole: "Frontend Developer",
    statLabel1: "Experience", statVal1: "3 Years",
    statLabel2: "Status", statVal2: "Searching for Internship",

    floatTag: "✓ Available Now",
    aboutLabel: "About Me",
    aboutTitle: "Crafting the web,<br>one pixel at a time.",
    aboutBio: "Hi, I'm <strong>Sujith Ganesan</strong> Iam intersting to create good inractive frontend desgins by code & figma tool based on user requirements",
    hi1Title: "Performance Obsessed", hi1Desc: "I optimize for Core Web Vitals and deliver sub-second load times.",
    hi2Title: "Design-Code Hybrid", hi2Desc: "Fluent in both Figma and VS Code. I bridge the gap between designers and engineers.",
    hi3Title: "Indie Game Developer", hi3Desc: "1 game shipped solo. Game dev keeps my problem-solving sharp and my creativity alive.",
    skillsLabel: "Technical Skills",
    skillsTitle: "My Toolkit",
    skillsSub: "Technologies and tools I use to build great products — both on the web and in-game.",
    projectsLabel: "Work",
    projectsTitle: "Featured Projects",
    projectsSub: "A selection of web apps and games I've built — each one a new problem solved.",
    contactLabel: "Contact",
    contactTitle: "Let's Build Something",
    contactSub: "Have a project idea, job opportunity, or just want to chat about tech and games? I'd love to hear from you.",
    submitText: "Send Message",
    subjectPlaceholder: "What's this about?",
    msgPlaceholder: "Tell me about your project...",
    footerTag: "Frontend Mode",
    toggleLabel: "🎮 Game Dev",
    navDevlogs: false,
    navTools: false,
  },
  game: {
    badge: "// INDIE_STUDIO > ONLINE",
    heroName: "Arya Kumar",
    heroTitle: "Indie Game Developer",
    heroDesc: " solo-made games I build yama car. Currently in development: OLD man (Story game).",
    cardName: "Sujith Ganesan",
    cardRole: "// INDIE_GAME_DEV",
    statLabel1: "Engine", statVal1: "Godot/pygame",
    statLabel2: "Status", statVal2: "In Development",
    statLabel3: "Next Launch", statVal3: "OLD man (Story game)",
    floatTag: "⚡ Currently Devving",
    aboutLabel: "// PLAYER_ONE",
    aboutTitle: "Solo dev. Full stack.<br>All heart.",
    aboutBio: "I'm <strong>Sujith Ganesan</strong> I has a intrest to learn a story game development now i start with indie game by pygame.",
     projectsTitle: "Games I've Shipped",
    projectsSub: "Each game is a complete experience, built solo. Click to play or download.",
    contactLabel: "// TRANSMISSION",
    contactTitle: "Send a Signal",
    contactSub: "Want to collaborate on a game, talk game design, or propose a project? Open a channel.",
    submitText: "Transmit Message",
    subjectPlaceholder: "Collaboration / Feedback / Bug Report",
    msgPlaceholder: "What's on your mind, player?",
    footerTag: "// GAME_DEV_MODE",
    toggleLabel: "💼 Frontend Dev",
    navDevlogs: true,
    navTools: true,
  }
};

// =============================================
// MODE MANAGEMENT
// =============================================
let currentMode = localStorage.getItem('portfolioMode') || 'frontend';

function applyMode(mode, animate = false) {
  const overlay = document.getElementById('transitionOverlay');
  const html = document.documentElement;

  if (animate) {
    // Flash overlay
    overlay.style.background = mode === 'game'
      ? 'radial-gradient(ellipse, rgba(0,255,255,0.12), rgba(191,0,255,0.08), transparent)'
      : 'radial-gradient(ellipse, rgba(29,78,216,0.08), transparent)';
    overlay.classList.add('flash');
    setTimeout(() => overlay.classList.remove('flash'), 500);
  }

  html.setAttribute('data-mode', mode);
  localStorage.setItem('portfolioMode', mode);
  currentMode = mode;

  const c = CONTENT[mode];

  // Update toggle
  document.getElementById('toggleLabel').textContent = c.toggleLabel;

  // Update hero content
  document.getElementById('heroBadge').textContent = c.badge;
  document.getElementById('heroTitle').textContent = c.heroTitle;
  document.getElementById('heroDesc').textContent = c.heroDesc;
  document.getElementById('cta1Text').textContent = c.cta1;
  document.getElementById('cta2Text').textContent = c.cta2;
  document.getElementById('stat1Num').textContent = c.stat1.num;
  document.getElementById('stat1Label').textContent = c.stat1.label;
  document.getElementById('stat2Num').textContent = c.stat2.num;
  document.getElementById('stat2Label').textContent = c.stat2.label;
  document.getElementById('stat3Num').textContent = c.stat3.num;
  document.getElementById('stat3Label').textContent = c.stat3.label;

  // About card
  document.getElementById('aboutCardName').textContent = c.cardName;
  document.getElementById('aboutCardRole').textContent = c.cardRole;
  document.getElementById('statLabel1').textContent = c.statLabel1;
  document.getElementById('statVal1').textContent = c.statVal1;
  document.getElementById('statLabel2').textContent = c.statLabel2;
  document.getElementById('statVal2').textContent = c.statVal2;
  document.getElementById('statLabel3').textContent = c.statLabel3;
  document.getElementById('statVal3').textContent = c.statVal3;
  document.getElementById('floatTag').textContent = c.floatTag;

  // About text
  document.getElementById('aboutLabel').textContent = c.aboutLabel;
  document.getElementById('aboutTitle').innerHTML = c.aboutTitle;
  document.getElementById('aboutBio').innerHTML = c.aboutBio;
  document.getElementById('hi1Title').textContent = c.hi1Title;
  document.getElementById('hi1Desc').textContent = c.hi1Desc;
  document.getElementById('hi2Title').textContent = c.hi2Title;
  document.getElementById('hi2Desc').textContent = c.hi2Desc;
  document.getElementById('hi3Title').textContent = c.hi3Title;
  document.getElementById('hi3Desc').textContent = c.hi3Desc;

  // Skills
  document.getElementById('skillsLabel').textContent = c.skillsLabel;
  document.getElementById('skillsTitle').textContent = c.skillsTitle;
  document.getElementById('skillsSub').textContent = c.skillsSub;

  // Projects
  document.getElementById('projectsLabel').textContent = c.projectsLabel;
  document.getElementById('projectsTitle').textContent = c.projectsTitle;
  document.getElementById('projectsSub').textContent = c.projectsSub;

  // Contact
  document.getElementById('contactLabel').textContent = c.contactLabel;
  document.getElementById('contactTitle').textContent = c.contactTitle;
  document.getElementById('contactSub').textContent = c.contactSub;
  document.getElementById('submitText').textContent = c.submitText;
  document.getElementById('subjectInput').placeholder = c.subjectPlaceholder;
  document.getElementById('msgArea').placeholder = c.msgPlaceholder;
  document.getElementById('footerModeTag').textContent = c.footerTag;

  // Nav game-only links
  document.querySelectorAll('.game-only').forEach(el => {
    el.style.display = mode === 'game' ? (el.classList.contains('game-only-flex') ? 'flex' : 'block') : 'none';
  });
  document.querySelectorAll('.frontend-only').forEach(el => {
    el.style.display = mode === 'frontend' ? 'block' : 'none';
  });

  // Re-trigger skill bars
  setTimeout(() => {
    document.querySelectorAll('.sbr-fill').forEach(bar => {
      bar.classList.remove('animate');
      void bar.offsetWidth;
      const w = parseFloat(bar.getAttribute('data-width') || '0');
      bar.style.transform = `scaleX(${w})`;
    });
  }, 300);

  // Particles
  updateParticles(mode);
}

function toggleMode() {
  const newMode = currentMode === 'frontend' ? 'game' : 'frontend';
  applyMode(newMode, true);
}

document.getElementById('modeToggle').addEventListener('click', toggleMode);

// =============================================
// PARTICLES
// =============================================
function updateParticles(mode) {
  const container = document.getElementById('particles');
  container.innerHTML = '';
  if (mode !== 'game') return;

  const colors = ['#00ffff', '#bf00ff', '#00ff41', '#ff6600'];
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 3 + 1;
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.cssText = `
      width:${size}px; height:${size}px;
      background:${color};
      left:${Math.random() * 100}vw;
      animation-duration:${8 + Math.random() * 12}s;
      animation-delay:${Math.random() * 10}s;
      box-shadow: 0 0 ${size*4}px ${color};
    `;
    container.appendChild(p);
  }
}

// =============================================
// SCROLL REVEAL
// =============================================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// =============================================
// SKILL BAR ANIMATION
// =============================================
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.sbr-fill').forEach(bar => {
        const w = parseFloat(bar.getAttribute('data-width') || '0');
        bar.style.transform = `scaleX(${w})`;
      });
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.skill-category-card').forEach(c => skillObserver.observe(c));

// =============================================
// NAV SCROLL
// =============================================
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  nav.style.boxShadow = window.scrollY > 40 ? 'var(--shadow)' : 'none';
});

// =============================================
// CONTACT FORM
// =============================================
function sendMessage(btn) {
  const span = document.getElementById('submitText');
  span.textContent = '...';
  btn.style.opacity = '0.7'; btn.disabled = true;
  setTimeout(() => {
    span.textContent = currentMode === 'game' ? '✓ Signal Sent!' : '✓ Message Sent!';
    btn.style.background = 'var(--badge-color)';
    btn.style.opacity = '1';
    setTimeout(() => {
      span.textContent = CONTENT[currentMode].submitText;
      btn.style.background = '';
      btn.disabled = false;
    }, 3000);
  }, 1500);
}

// =============================================
// INIT
// =============================================
applyMode(currentMode, false);