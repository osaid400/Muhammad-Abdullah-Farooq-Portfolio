// ============================================
// Theme Toggle — Dark / Light Mode
// Saves preference in localStorage
// ============================================

const toggleBtn = document.getElementById('theme-toggle');
const root = document.documentElement;

// Sync button label with current theme on load
function updateThemeToggle() {
  const current = root.getAttribute('data-theme');
  toggleBtn.textContent = current === 'dark' ? '☀️' : '🌙';
}

updateThemeToggle();

// Toggle on click with smooth transition
toggleBtn.addEventListener('click', function () {
  const current = root.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';

  root.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateThemeToggle();
});

// ============================================
// Smooth Scroll for Navigation Links
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      const element = document.querySelector(href);
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ============================================
// Navbar Shadow on Scroll
// ============================================

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function () {
  if (window.scrollY > 10) {
    navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
  } else {
    navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
  }
}, { passive: true });

// ============================================
// Intersection Observer for Scroll Animations
// ============================================

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.animation = entry.target.getAttribute('data-animation') || 'fadeInUp 0.6s ease-out forwards';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in-up').forEach(el => {
  el.style.opacity = '0';
  observer.observe(el);
});

// ============================================
// Enhanced Skill Bars Animation
// ============================================

const skillProgressBars = document.querySelectorAll('.skill-progress');

const skillObserver = new IntersectionObserver(function (entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const width = entry.target.style.width;
      entry.target.style.width = '0';
      setTimeout(() => {
        entry.target.style.transition = 'width 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        entry.target.style.width = width;
      }, 100);
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

skillProgressBars.forEach(bar => {
  skillObserver.observe(bar);
});

// ============================================
// Hover Effect for Project Cards
// ============================================

document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mouseenter', function () {
    this.style.transform = 'translateY(-8px)';
  });
  card.addEventListener('mouseleave', function () {
    this.style.transform = 'translateY(0)';
  });
});

// ============================================
// Stagger Animation for Cards
// ============================================

function staggerElements(selector) {
  const elements = document.querySelectorAll(selector);
  elements.forEach((el, index) => {
    if (!el.style.animationDelay) {
      el.style.animationDelay = `${index * 0.1}s`;
    }
  });
}

staggerElements('.about-card');
staggerElements('.project-card');
staggerElements('.timeline-item');
staggerElements('.skill-item');

// ============================================
// Active Navigation Link Highlighting
// ============================================

window.addEventListener('scroll', () => {
  let current = '';
  const sections = document.querySelectorAll('.section');
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').slice(1) === current) {
      link.classList.add('active');
    }
  });
});

// ============================================
// Page Load Animation
// ============================================

window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});

// Initial state
document.body.style.opacity = '1';

// ============================================
// Click Animation for Buttons
// ============================================

document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
  });
});

// ============================================
// Contact Card Interactions
// ============================================

document.querySelectorAll('.contact-card').forEach(card => {
  card.addEventListener('mouseenter', function () {
    this.style.transform = 'translateY(-12px) scale(1.02)';
  });
  card.addEventListener('mouseleave', function () {
    this.style.transform = 'translateY(0) scale(1)';
  });
});
