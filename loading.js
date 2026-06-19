/* ═══════════════════════════════════════════════════════════════
   loading.js — Princess AI Menu
   Loading screen, hero reveal, GSAP animations
   ═══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  const loadingScreen = document.getElementById('loading-screen');
  const site          = document.getElementById('site');
  const progressFill  = document.getElementById('progress-fill');
  const menuFab       = document.getElementById('menu-fab');
  const heroPH        = document.getElementById('hero-placeholder');

  // ── CHECK VIDEO ──
  const heroVideo = document.getElementById('hero-video');
  const heroVideoSrc = heroVideo?.querySelector('source')?.src;

  // If no real video, show placeholder
  if (heroVideo) {
    heroVideo.addEventListener('error', () => {
      heroVideo.style.display = 'none';
      if (heroPH) heroPH.style.display = 'flex';
    });

    // If video can play, show it; hide placeholder
    heroVideo.addEventListener('canplaythrough', () => {
      if (heroPH) heroPH.style.display = 'none';
    });

    // Initially show placeholder while checking
    if (heroPH) heroPH.style.display = 'flex';
  }

  // ── LOADING PROGRESS SIMULATION ──
  let progress = 0;
  const duration = 2400; // ms
  const interval = 30;
  const steps = duration / interval;
  const increment = 100 / steps;

  const timer = setInterval(() => {
    progress = Math.min(progress + increment + (Math.random() * increment * 0.5), 100);
    if (progressFill) progressFill.style.width = `${progress}%`;

    if (progress >= 100) {
      clearInterval(timer);
      setTimeout(revealSite, 300);
    }
  }, interval);

  // ── REVEAL SITE ──
  function revealSite() {
    // Exit loading
    loadingScreen.classList.add('exit');
    setTimeout(() => {
      loadingScreen.style.display = 'none';
    }, 700);

    // Show site
    site.classList.remove('hidden');
    site.style.opacity = '1';
    site.style.pointerEvents = 'all';

    document.body.classList.remove('no-scroll');

    // GSAP entrance (if available)
    if (typeof gsap !== 'undefined') {
      gsapEntrance();
    } else {
      // Fallback: show FAB after delay
      setTimeout(showFab, 2500);
    }
  }

  // ── GSAP ENTRANCE ──
  function gsapEntrance() {
    const tl = gsap.timeline({ onComplete: showFab });

    // Hero content stagger
    tl.from('.hero-eyebrow', {
      opacity: 0, y: 20, duration: 0.8, ease: 'power3.out', delay: 0.3
    })
    .from('.hero-title', {
      opacity: 0, y: 30, duration: 1, ease: 'power3.out'
    }, '-=0.5')
    .from('.hero-subtitle', {
      opacity: 0, y: 20, duration: 0.8, ease: 'power3.out'
    }, '-=0.6')
    .from('.site-header', {
      opacity: 0, y: -20, duration: 0.6, ease: 'power2.out'
    }, 0.2)
    .from('.ai-widget', {
      opacity: 0, x: 20, duration: 0.6, ease: 'power2.out'
    }, 0.4);
  }

  // ── SHOW FAB ──
  function showFab() {
    if (!menuFab) return;
    menuFab.classList.add('visible');
  }

  // ── PAGE TRANSITION ENTRY ──
  // If navigated from a category page, do a fade-in
  const overlay = document.querySelector('.page-transition-overlay');
  if (overlay && overlay.classList.contains('leaving')) {
    overlay.addEventListener('animationend', () => overlay.remove());
  }
});
