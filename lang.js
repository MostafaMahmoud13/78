/* ═══════════════════════════════════════════════════════════════
   lang.js — Princess AI Menu
   Bilingual EN / AR with RTL support
   ═══════════════════════════════════════════════════════════════ */

const Lang = (() => {
  let currentLang = localStorage.getItem('princess-lang') || 'en';

  function apply(lang) {
    currentLang = lang;
    localStorage.setItem('princess-lang', lang);

    const htmlEl = document.documentElement;
    htmlEl.setAttribute('lang', lang);
    htmlEl.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    // Update all [data-en] / [data-ar] elements
    document.querySelectorAll('[data-en], [data-ar]').forEach(el => {
      const text = el.getAttribute(`data-${lang}`);
      if (text !== null) el.textContent = text;
    });

    // Active state on switcher buttons
    const arBtn = document.getElementById('lang-ar');
    const enBtn = document.getElementById('lang-en');
    if (arBtn) arBtn.classList.toggle('active', lang === 'ar');
    if (enBtn) enBtn.classList.toggle('active', lang === 'en');
  }

  function toggle() {
    apply(currentLang === 'en' ? 'ar' : 'en');
  }

  function init() {
    // Wire up the switcher
    const btn = document.getElementById('lang-btn');
    if (btn) {
      btn.addEventListener('click', toggle);
    }

    // Individual lang labels
    document.getElementById('lang-ar')?.addEventListener('click', e => {
      e.stopPropagation();
      apply('ar');
    });
    document.getElementById('lang-en')?.addEventListener('click', e => {
      e.stopPropagation();
      apply('en');
    });

    apply(currentLang);
  }

  return { init, apply, toggle, getCurrent: () => currentLang };
})();

document.addEventListener('DOMContentLoaded', () => Lang.init());
