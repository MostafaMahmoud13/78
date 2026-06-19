/* ═══════════════════════════════════════════════════════════════
   menu-overlay.js — Princess AI Menu
   Categories data + overlay open/close + animations
   ═══════════════════════════════════════════════════════════════ */

const MenuOverlay = (() => {
  const CATEGORIES = [
    { id: 'soups',           en: 'Soups',           ar: 'شوربات',       icon: '🍲', page: 'pages/soups.html',       color: '#C9843A' },
    { id: 'salads',          en: 'Salads',          ar: 'سلطات',        icon: '🥗', page: 'pages/salads.html',      color: '#5A9E4A' },
    { id: 'oriental',        en: 'Oriental Dishes', ar: 'أطباق شرقية',  icon: '🫕', page: 'pages/oriental.html',    color: '#B5451A' },
    { id: 'chicken',         en: 'Chicken',         ar: 'دجاج',         icon: '🍗', page: 'pages/chicken.html',     color: '#D4A232' },
    { id: 'beef',            en: 'Beef',            ar: 'لحوم',         icon: '🥩', page: 'pages/beef.html',        color: '#8B1A1A' },
    { id: 'seafood',         en: 'Seafood',         ar: 'مأكولات بحرية', icon: '🦐', page: 'pages/seafood.html',    color: '#1A6E8B' },
    { id: 'sandwiches',      en: 'Sandwiches',      ar: 'سندويشات',     icon: '🥙', page: 'pages/sandwiches.html', color: '#A07840' },
    { id: 'desserts',        en: 'Desserts',        ar: 'حلويات',       icon: '🍫', page: 'pages/desserts.html',    color: '#7B3F00' },
    { id: 'pizza',           en: 'Pizza',           ar: 'بيتزا',        icon: '🍕', page: 'pages/pizza.html',       color: '#C0392B' },
    { id: 'feteer',          en: 'Feteer',          ar: 'فطير',         icon: '🫓', page: 'pages/feteer.html',      color: '#C8A44A' },
    { id: 'fresh-juices',    en: 'Fresh Juices',    ar: 'عصائر طازجة',  icon: '🍊', page: 'pages/fresh-juices.html',color: '#E8832A' },
    { id: 'smoothies',       en: 'Smoothies',       ar: 'سموذي',        icon: '🥤', page: 'pages/smoothies.html',   color: '#8B44A8' },
    { id: 'milkshakes',      en: 'Milkshakes',      ar: 'ميلك شيك',     icon: '🧋', page: 'pages/milkshakes.html',  color: '#D46EA0' },
    { id: 'iced-drinks',     en: 'Iced Drinks',     ar: 'مشروبات مثلجة', icon: '🧊', page: 'pages/iced-drinks.html', color: '#2A8EC8' },
    { id: 'hot-drinks',      en: 'Hot Drinks',      ar: 'مشروبات ساخنة', icon: '☕', page: 'pages/hot-drinks.html',  color: '#6B3E26' },
  ];

  let isOpen = false;

  function buildCategories() {
    const nav = document.getElementById('menu-categories');
    if (!nav) return;

    CATEGORIES.forEach((cat, i) => {
      const a = document.createElement('a');
      a.href = cat.page;
      a.className = 'menu-category-item';
      a.style.setProperty('--cat-color', cat.color);
      a.style.setProperty('--anim-delay', `${0.05 + i * 0.04}s`);
      a.setAttribute('data-id', cat.id);

      a.innerHTML = `
        <span class="menu-cat-icon">${cat.icon}</span>
        <span class="menu-cat-name" data-en="${cat.en}" data-ar="${cat.ar}">${cat.en}</span>
      `;

      // Intercept click for page transition
      a.addEventListener('click', e => {
        e.preventDefault();
        navigateTo(cat.page);
      });

      nav.appendChild(a);
    });

    // Apply lang to newly created elements
    if (typeof Lang !== 'undefined') {
      Lang.apply(Lang.getCurrent());
    }
  }

  function navigateTo(url) {
    close();
    const overlay = document.createElement('div');
    overlay.className = 'page-transition-overlay entering';
    document.body.appendChild(overlay);

    setTimeout(() => {
      window.location.href = url;
    }, 380);
  }

  function open() {
    if (isOpen) return;
    isOpen = true;
    const el = document.getElementById('menu-overlay');
    if (!el) return;
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');

    // Stagger animation delays
    el.querySelectorAll('.menu-category-item').forEach((item, i) => {
      item.style.animationDelay = `${0.08 + i * 0.035}s`;
    });

    const fab = document.getElementById('menu-fab');
    if (fab) fab.classList.add('open');
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    const el = document.getElementById('menu-overlay');
    if (!el) return;
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');

    const fab = document.getElementById('menu-fab');
    if (fab) fab.classList.remove('open');
  }

  function toggle() {
    isOpen ? close() : open();
  }

  function init() {
    buildCategories();

    document.getElementById('menu-fab')?.addEventListener('click', toggle);
    document.getElementById('menu-close-btn')?.addEventListener('click', close);

    // Close on backdrop click
    document.getElementById('menu-overlay')?.addEventListener('click', e => {
      if (e.target === e.currentTarget || e.target.classList.contains('menu-overlay-bg')) {
        close();
      }
    });

    // Close with Escape
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && isOpen) close();
    });
  }

  return { init, open, close, toggle, CATEGORIES };
})();

document.addEventListener('DOMContentLoaded', () => MenuOverlay.init());
