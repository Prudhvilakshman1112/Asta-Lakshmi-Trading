// ============================================
// ANIMATIONS MODULE - GSAP ScrollTrigger
// Premium reveal animations with robust fallbacks
// ============================================
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initAnimations() {
  // --- Reveal UP animations ---
  gsap.utils.toArray('.reveal-up').forEach(el => {
    gsap.to(el, {
      opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
    });
  });

  // --- Reveal LEFT ---
  gsap.utils.toArray('.reveal-left').forEach(el => {
    gsap.to(el, {
      opacity: 1, x: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
    });
  });

  // --- Reveal RIGHT ---
  gsap.utils.toArray('.reveal-right').forEach(el => {
    gsap.to(el, {
      opacity: 1, x: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
    });
  });

  // --- Stagger grid children (expertise cards, factsheet, etc.) ---
  // Use fromTo instead of from to ensure proper animation and visibility
  gsap.utils.toArray('.stagger-grid').forEach(grid => {
    const children = grid.children;
    if (children.length === 0) return; // skip dynamic grids that aren't populated yet

    gsap.fromTo(children,
      { opacity: 0, y: 36 },
      {
        opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: {
          trigger: grid,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // --- Counter animation ---
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      onEnter: () => {
        gsap.to({ val: 0 }, {
          val: target, duration: 2.2, ease: 'power2.out',
          onUpdate: function() { el.textContent = prefix + Math.floor(this.targets()[0].val).toLocaleString('en-IN') + suffix; }
        });
      },
      once: true
    });
  });

  // --- Hero animation sequence ---
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero-badge', { opacity: 0, y: 24, duration: 0.7 }, 0.2)
      .from('.hero-title', { opacity: 0, y: 36, duration: 0.9 }, 0.4)
      .from('.hero-desc', { opacity: 0, y: 24, duration: 0.7 }, 0.7)
      .from('.hero-buttons', { opacity: 0, y: 20, duration: 0.7 }, 0.9)
      .from('.hero-stats .stat-item', { opacity: 0, y: 24, duration: 0.6, stagger: 0.12 }, 1.1);
  }

  // --- Parallax on hero background ---
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    gsap.to(heroBg, {
      yPercent: 18,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });
  }
}

// --- Animate dynamically rendered grids (called after JS renders products) ---
export function animateGrid(gridEl) {
  if (!gridEl || gridEl.children.length === 0) return;
  gsap.fromTo(gridEl.children,
    { opacity: 0, y: 36 },
    {
      opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out',
      scrollTrigger: {
        trigger: gridEl,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    }
  );
}

// --- Create floating particles ---
export function initParticles() {
  const container = document.querySelector('.hero-particles');
  if (!container) return;

  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 8 + 's';
    particle.style.animationDuration = (6 + Math.random() * 6) + 's';
    particle.style.width = (1 + Math.random() * 3) + 'px';
    particle.style.height = particle.style.width;
    container.appendChild(particle);
  }
}
