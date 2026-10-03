/**
 * ====================================================================
 * PRANAV PORTFOLIO - MAIN JAVASCRIPT ENGINE
 * Handles interactive animations, particle canvas, filtering,
 * typing effects, scroll reveals, progress bar, and form interactions.
 * ====================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all interactive modules
  initScrollProgressBar();
  initParticleCanvas();
  initTypingAnimation();
  initNavbarAndScroll();
  initDynamicContent();
  initProjectFilters();
  initSkillFilters();
  initGithubActivityGrid();
  initContactForm();
  initScrollReveal();
  initCopyButtons();
  initHapticFeedback();
});

/* ====================================================================
   0. SCROLL PROGRESS BAR
   ==================================================================== */
function initScrollProgressBar() {
  const progressBar = document.getElementById('scroll-progress');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${scrollPercent}%`;
  });
}

/* ====================================================================
   1. BACKGROUND PARTICLE CANVAS
   ==================================================================== */
function initParticleCanvas() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  
  // Mouse position for subtle interactive repulsion
  const mouse = { x: null, y: null, radius: 110 };

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    createParticles();
  }

  function createParticles() {
    particles = [];
    const particleCount = Math.min(Math.floor((width * height) / 15000), 80);
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 1.8 + 0.8,
        alpha: Math.random() * 0.4 + 0.2,
        color: 'rgba(56, 189, 248, '
      });
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      // Move particle
      p.x += p.vx;
      p.y += p.vy;

      // Wrap around edges
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      // Mouse repulsion
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          p.x -= (dx / dist) * force * 1.6;
          p.y -= (dy / dist) * force * 1.6;
        }
      }

      // Draw particle
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color + p.alpha + ')';
      ctx.fill();

      // Connect nearby particles
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 115) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          const lineAlpha = (1 - dist / 115) * 0.16;
          ctx.strokeStyle = `rgba(56, 189, 248, ${lineAlpha})`;
          ctx.lineWidth = 0.65;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  resize();
  animate();
}

/* ====================================================================
   2. HERO TYPING ANIMATION
   ==================================================================== */
function initTypingAnimation() {
  const typingElement = document.getElementById('typing-text');
  if (!typingElement) return;

  const titles = (typeof PORTFOLIO_DATA !== 'undefined' && PORTFOLIO_DATA.heroTitles) 
    ? PORTFOLIO_DATA.heroTitles 
    : [
        "Junior Web Developer",
        "Future Full-Stack Developer",
        "Plus One Student & Learner",
        "Creative Problem Solver"
      ];

  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 90;

  function type() {
    const currentTitle = titles[titleIndex];

    if (isDeleting) {
      typingElement.textContent = currentTitle.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 40;
    } else {
      typingElement.textContent = currentTitle.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 95;
    }

    if (!isDeleting && charIndex === currentTitle.length) {
      typingSpeed = 2200;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      typingSpeed = 350;
    }

    setTimeout(type, typingSpeed);
  }

  setTimeout(type, 600);
}

/* ====================================================================
   3. NAVBAR & SCROLL HIGHLIGHTING
   ==================================================================== */
function initNavbarAndScroll() {
  const navbar = document.getElementById('navbar');
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerOverlay = document.getElementById('drawer-overlay');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const backToTopBtn = document.getElementById('back-to-top');

  // Sticky Navbar on Scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    highlightActiveNavLink();
  });

  // Mobile Drawer Toggle
  function toggleDrawer() {
    hamburgerBtn.classList.toggle('open');
    mobileDrawer.classList.toggle('open');
    drawerOverlay.classList.toggle('open');
    document.body.style.overflow = mobileDrawer.classList.contains('open') ? 'hidden' : '';
  }

  function closeDrawer() {
    hamburgerBtn.classList.remove('open');
    mobileDrawer.classList.remove('open');
    drawerOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', toggleDrawer);
  }

  if (drawerOverlay) {
    drawerOverlay.addEventListener('click', closeDrawer);
  }

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // Active Nav Link Spy
  const sections = document.querySelectorAll('section[id]');
  function highlightActiveNavLink() {
    const scrollY = window.pageYOffset + 160;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  // Back to Top Button
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ====================================================================
   4. DYNAMIC DATA RENDERING (WHAT I DO, SKILLS, PROJECTS, JOURNEY)
   ==================================================================== */
function initDynamicContent() {
  if (typeof PORTFOLIO_DATA === 'undefined') return;

  renderWhatIDo();
  renderSkills('all');
  renderProjects('all');
  renderJourney();
}

// Render "What I Do" Cards
function renderWhatIDo() {
  const container = document.getElementById('what-i-do-container');
  if (!container || !PORTFOLIO_DATA.whatIDo) return;

  const iconMap = {
    'code': '<i class="fas fa-code"></i>',
    'terminal': '<i class="fas fa-terminal"></i>',
    'layout': '<i class="fas fa-layer-group"></i>',
    'palette': '<i class="fas fa-paint-brush"></i>',
    'cpu': '<i class="fas fa-microchip"></i>',
    'sparkles': '<i class="fas fa-magic"></i>',
    'folder-git-2': '<i class="fas fa-folder-open"></i>'
  };

  container.innerHTML = PORTFOLIO_DATA.whatIDo.map((item, index) => `
    <div class="glass-card service-card reveal-up delay-${((index % 4) + 1) * 100}">
      <div class="service-icon-box">
        ${iconMap[item.icon] || '<i class="fas fa-code"></i>'}
      </div>
      <h3 class="service-title">${item.title}</h3>
      <p class="service-desc">${item.description}</p>
    </div>
  `).join('');
}

// Render Skills Cards
function renderSkills(category) {
  const container = document.getElementById('skills-container');
  if (!container || !PORTFOLIO_DATA.skills) return;

  const filtered = category === 'all' 
    ? PORTFOLIO_DATA.skills 
    : PORTFOLIO_DATA.skills.filter(s => s.category === category);

  const iconMap = {
    'python': '<i class="fab fa-python"></i>',
    'c': '<i class="fas fa-code"></i>',
    'cpp': '<i class="fas fa-laptop-code"></i>',
    'java': '<i class="fab fa-java"></i>',
    'javascript': '<i class="fab fa-js-square"></i>',
    'html': '<i class="fab fa-html5"></i>',
    'css': '<i class="fab fa-css3-alt"></i>',
    'git': '<i class="fab fa-git-alt"></i>',
    'github': '<i class="fab fa-github"></i>',
    'globe': '<i class="fas fa-globe"></i>'
  };

  container.innerHTML = filtered.map((skill, index) => `
    <div class="skill-card fade-in-item" style="--skill-color: ${skill.color}">
      <div class="skill-header">
        <div class="skill-icon-wrapper">
          ${iconMap[skill.icon] || '<i class="fas fa-code"></i>'}
        </div>
        <div class="skill-name-group">
          <h4 class="skill-name">${skill.name}</h4>
          <span class="skill-level-pill">${skill.level}</span>
        </div>
      </div>
      <p class="skill-desc">${skill.description}</p>
    </div>
  `).join('');
}

// Render Projects Cards
function renderProjects(category) {
  const container = document.getElementById('projects-container');
  if (!container || !PORTFOLIO_DATA.projects) return;

  const filtered = category === 'all' 
    ? PORTFOLIO_DATA.projects 
    : PORTFOLIO_DATA.projects.filter(p => p.category === category);

  const categoryIcons = {
    'web': '<i class="fas fa-globe"></i>',
    'javascript': '<i class="fab fa-js"></i>',
    'python': '<i class="fab fa-python"></i>',
    'programming': '<i class="fas fa-code"></i>'
  };

  container.innerHTML = filtered.map((project, index) => `
    <div class="project-card fade-in-item">
      <div class="project-banner">
        <div class="project-banner-pattern"></div>
        <div class="project-banner-icon">
          ${categoryIcons[project.category] || '<i class="fas fa-cube"></i>'}
        </div>
        <span class="project-badge-tag">${project.badge || project.categoryLabel}</span>
      </div>
      <div class="project-content">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-desc">${project.description}</p>
        <div class="project-tags">
          ${project.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
        </div>
        <div class="project-footer">
          <a href="${project.githubUrl}" class="btn btn-secondary btn-sm" target="_blank" rel="noopener noreferrer">
            <i class="fab fa-github"></i> Repository
          </a>
          ${project.demoUrl && project.demoUrl !== '#' ? `
            <a href="${project.demoUrl}" class="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer">
              <i class="fas fa-external-link-alt"></i> Live Demo
            </a>
          ` : `
            <span class="btn btn-secondary btn-sm" style="opacity: 0.65; cursor: default;">
              <i class="fas fa-clock"></i> In Progress
            </span>
          `}
        </div>
      </div>
    </div>
  `).join('');
}

// Render Developer Journey Timeline
function renderJourney() {
  const container = document.getElementById('journey-container');
  if (!container || !PORTFOLIO_DATA.journey) return;

  container.innerHTML = PORTFOLIO_DATA.journey.map((item, index) => `
    <div class="timeline-item reveal-up delay-${((index % 3) + 1) * 150}">
      <div class="timeline-node"></div>
      <div class="timeline-card">
        <div class="timeline-header">
          <span class="timeline-step-badge">STEP ${item.step}</span>
          <span class="timeline-status">${item.status}</span>
        </div>
        <h3 class="timeline-title">${item.title}</h3>
        <p class="timeline-desc">${item.description}</p>
        <div class="timeline-skills-list">
          ${item.skills.map(s => `<span class="timeline-skill-pill">${s}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

/* ====================================================================
   5. SKILLS & PROJECTS FILTER BUTTONS
   ==================================================================== */
function initSkillFilters() {
  const buttons = document.querySelectorAll('.skill-filter-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      triggerHaptic(8);
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const category = btn.getAttribute('data-category');
      renderSkills(category);
    });
  });
}

function initProjectFilters() {
  const buttons = document.querySelectorAll('.project-filter-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      triggerHaptic(8);
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const category = btn.getAttribute('data-category');
      renderProjects(category);
    });
  });
}

/* ====================================================================
   6. GITHUB ACTIVITY GRID SIMULATION
   ==================================================================== */
function initGithubActivityGrid() {
  const grid = document.getElementById('github-activity-grid');
  if (!grid) return;

  // Generate 52 weeks x 7 days = 364 cells with realistic contribution weights
  const totalCells = 364;
  let html = '';
  
  for (let i = 0; i < totalCells; i++) {
    const rand = Math.random();
    let level = 0;
    if (rand > 0.85) level = 4;
    else if (rand > 0.70) level = 3;
    else if (rand > 0.52) level = 2;
    else if (rand > 0.32) level = 1;

    const levelClass = level > 0 ? `level-${level}` : '';
    const contributions = level === 0 ? 'No contributions' : `${level * 2 + Math.floor(Math.random() * 3)} commits`;

    html += `<div class="activity-cell ${levelClass}" title="${contributions}" data-tooltip="${contributions}"></div>`;
  }

  grid.innerHTML = html;
}

/* ====================================================================
   7. CONTACT FORM SUBMISSION & VALIDATION (GOOGLE FORMS INTEGRATION)
   ==================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  initConfirmationModal();

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const messageInput = document.getElementById('contact-message');

    const nameValue = nameInput ? nameInput.value.trim() : '';
    const emailValue = emailInput ? emailInput.value.trim() : '';
    const messageValue = messageInput ? messageInput.value.trim() : '';

    if (!nameValue || !emailValue || !messageValue) {
      showToast('Please fill out all fields before submitting!', 'warning');
      return;
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailValue)) {
      showToast('Please enter a valid email address!', 'warning');
      if (emailInput) emailInput.focus();
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn ? submitBtn.innerHTML : 'Send Message';
    if (submitBtn) {
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      submitBtn.disabled = true;
    }

    // Google Form Configuration
    const formConfig = (typeof PORTFOLIO_DATA !== 'undefined' && PORTFOLIO_DATA.googleForm)
      ? PORTFOLIO_DATA.googleForm
      : {
          actionUrl: 'https://docs.google.com/forms/u/0/d/e/1FAIpQLScYGBxHxPGuV8A0Jjm8I2mqFQxaj526qxlJTesFaxxLlEyCiQ/formResponse',
          entries: {
            name: 'entry.523974708',
            email: 'entry.2106702789',
            message: 'entry.141726077'
          }
        };

    const formData = new FormData();
    formData.append(formConfig.entries.name, nameValue);
    formData.append(formConfig.entries.email, emailValue);
    formData.append(formConfig.entries.message, messageValue);

    try {
      await fetch(formConfig.actionUrl, {
        method: 'POST',
        mode: 'no-cors',
        body: formData
      });

      if (submitBtn) {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }
      form.reset();
      
      // Trigger confirmation popup and toast notification
      showConfirmationModal(nameValue, emailValue);
      showToast(`Thank you, ${nameValue}! Your message has been sent successfully.`, 'success');
    } catch (error) {
      console.error('Submission error:', error);
      if (submitBtn) {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      }
      showToast('There was an issue sending your message. Please try again or email directly!', 'warning');
    }
  });
}

/* ====================================================================
   7.1 CONFIRMATION MODAL LOGIC
   ==================================================================== */
function initConfirmationModal() {
  const modal = document.getElementById('confirmation-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const okBtn = document.getElementById('modal-ok-btn');
  if (!modal) return;

  function closeModal() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  if (okBtn) {
    okBtn.addEventListener('click', closeModal);
  }

  // Close when clicking backdrop outside modal-card
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Close on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

function showConfirmationModal(name, email) {
  const modal = document.getElementById('confirmation-modal');
  const nameEl = document.getElementById('modal-user-name');
  const emailEl = document.getElementById('modal-user-email');
  if (!modal) return;

  if (nameEl) nameEl.textContent = name || 'there';
  if (emailEl) emailEl.textContent = email || 'Your Email';

  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

/* ====================================================================
   8. TOAST NOTIFICATION SYSTEM
   ==================================================================== */
function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  
  const icon = type === 'success' ? '<i class="fas fa-check-circle toast-icon"></i>' : '<i class="fas fa-exclamation-triangle toast-icon" style="color:#f59e0b"></i>';
  
  toast.innerHTML = `${icon}<span>${message}</span>`;
  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 400);
  }, 4000);
}

/* ====================================================================
   9. SCROLL REVEAL (INTERSECTION OBSERVER)
   ==================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale, .reveal-fade');
  
  if (!('IntersectionObserver' in window)) {
    revealElements.forEach(el => el.classList.add('active'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -30px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* ====================================================================
   10. COPY TO CLIPBOARD BUTTONS
   ==================================================================== */
function initCopyButtons() {
  const copyBtns = document.querySelectorAll('[data-copy]');
  copyBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      triggerHaptic(12);
      const textToCopy = btn.getAttribute('data-copy');
      if (textToCopy && !textToCopy.includes('[ADD')) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(`Copied "${textToCopy}" to clipboard!`, 'success');
        });
      }
    });
  });
}

/* ====================================================================
   11. TACTILE & HAPTIC FEEDBACK ENGINE
   Lightweight, discrete vibration on mobile taps for a premium tactile feel
   ==================================================================== */
function triggerHaptic(duration = 10) {
  try {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(duration);
    }
  } catch (err) {
    // Fail silently if vibration is denied or unsupported
  }
}

function initHapticFeedback() {
  const interactiveSelectors = [
    '.btn',
    '.nav-link',
    '.mobile-nav-link',
    '.filter-btn',
    '.code-copy-action',
    '#hamburger-btn',
    '.drawer-overlay',
    '.back-to-top-btn',
    '.mini-social-link',
    '.profile-social-btn',
    '.social-link',
    '.timeline-node',
    '.form-submit-btn'
  ];

  interactiveSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      el.addEventListener('click', () => {
        triggerHaptic(10);
      }, { passive: true });
    });
  });

  // Hero IDE code snippet copy button
  const heroCopyBtn = document.getElementById('hero-code-copy-btn');
  if (heroCopyBtn) {
    heroCopyBtn.addEventListener('click', () => {
      const codeSnippet = `const developer = {
  name: "Pranav",
  age: 16,
  education: "Plus One (Higher Secondary)",
  role: "Junior Web Developer",
  goal: "Full-Stack Web Developer",
  languages: ["JS", "Python", "C/C++", "Java"],
  status: "Learning & Building Daily"
};`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(codeSnippet).then(() => {
          triggerHaptic(15);
          const tooltip = document.getElementById('hero-copy-tooltip');
          const icon = document.getElementById('hero-copy-icon');
          if (tooltip) tooltip.textContent = 'Copied!';
          if (icon) icon.className = 'fas fa-check';
          showToast('Developer snippet copied to clipboard!', 'success');
          setTimeout(() => {
            if (tooltip) tooltip.textContent = 'Copy';
            if (icon) icon.className = 'far fa-copy';
          }, 2000);
        }).catch(() => {
          triggerHaptic(10);
        });
      }
    });
  }
}
