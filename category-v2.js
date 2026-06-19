/**
 * category-v2.js — Princess AI Menu
 * Clean-slate category page controller.
 *
 * Architecture:
 *  - Reads CATEGORY_CONFIG (injected by each page's inline <script>)
 *  - Merges per-item image/theme data from window.ITEM_MEDIA (category-data.js)
 *  - Builds the entire UI into #cat-root (injected into <body>)
 *  - All transitions owned exclusively by GSAP — zero CSS opacity tricks
 *  - Detail panel is ALWAYS visible; content updates via GSAP crossfade of text
 *  - Graceful fallback when images / videos are missing
 *  - Console stays clean — all asset errors silently caught
 */

(function () {
  'use strict';

  /* ══════════════════════════════════════════════════════════════
     GUARD — abort cleanly if config missing
     ══════════════════════════════════════════════════════════════ */
  if (!window.CATEGORY_CONFIG) return;

  const CFG = window.CATEGORY_CONFIG;

  /* ══════════════════════════════════════════════════════════════
     MERGE per-item image / theme from category-data.js
     ══════════════════════════════════════════════════════════════ */
  (function mergeMedia() {
    const media = window.ITEM_MEDIA;
    if (!media || !media[CFG.id]) return;
    const overrides = media[CFG.id];
    CFG.items.forEach((item, i) => {
      const o = overrides[i];
      if (!o) return;
      if (o.image !== undefined) item.image = o.image;
      if (o.video !== undefined) item.video = o.video;
      if (o.theme !== undefined) item.theme = o.theme;
    });
  })();

  /* ══════════════════════════════════════════════════════════════
     LANGUAGE HELPERS
     ══════════════════════════════════════════════════════════════ */
  const getLang = () => document.documentElement.getAttribute('data-lang') || 'en';

  function t(item, enKey, arKey) {
    return getLang() === 'ar' ? (item[arKey] || item[enKey] || '') : (item[enKey] || '');
  }

  function applyLangAttr(el, enVal, arVal) {
    el.setAttribute('data-en', enVal || '');
    el.setAttribute('data-ar', arVal || enVal || '');
  }

  /* ══════════════════════════════════════════════════════════════
     DOM BUILDER — creates the entire #cat-root structure
     ══════════════════════════════════════════════════════════════ */
  function buildDOM() {
    /* Remove old cat-page if present from legacy template */
    const legacy = document.getElementById('cat-page');
    if (legacy) legacy.remove();

    /* ── root grid ── */
    const root = el('div', { id: 'cat-root' });

    /* ── LEFT: list column ── */
    const listCol = el('div', { id: 'cat-list-col' });

    const eyebrow = el('span', { className: 'cl-eyebrow' });
    eyebrow.setAttribute('data-en', CFG.categoryName);
    eyebrow.setAttribute('data-ar', CFG.categoryNameAr || CFG.categoryName);
    eyebrow.textContent = CFG.categoryName;

    const foodList = el('ul', { id: 'food-list' });

    listCol.appendChild(eyebrow);
    listCol.appendChild(foodList);

    /* ── RIGHT: hero column ── */
    const heroCol = el('div', { id: 'cat-hero-col' });

    /* Background canvas with two cross-fade layers */
    const bgCanvas = el('div', { id: 'bg-canvas' });
    const bgLayerA = el('div', { className: 'bg-layer', id: 'bg-layer-a' });
    const bgLayerB = el('div', { className: 'bg-layer', id: 'bg-layer-b' });
    bgLayerB.style.opacity = '0';
    bgCanvas.appendChild(bgLayerA);
    bgCanvas.appendChild(bgLayerB);

    /* Placeholder shown when no image */
    const bgPH = el('div', { id: 'bg-placeholder' });
    const bpGrad = el('div', { className: 'bp-gradient' });
    const bpGlow = el('div', { className: 'bp-glow' });
    const bpIcon = el('div', { className: 'bp-icon' });
    const bpCrown = buildCrownSVG('bp-crown');
    const bpLabel = el('span', { className: 'bp-label' });
    bpLabel.textContent = CFG.categoryName;
    bpIcon.appendChild(bpCrown);
    bpIcon.appendChild(bpLabel);
    bgPH.appendChild(bpGrad);
    bgPH.appendChild(bpGlow);
    bgPH.appendChild(bpIcon);

   /* Video container */
const bgVideoWrap = el('div', { id: 'bg-video-wrap' });

const bgVideo = el('video');

bgVideo.id = 'bg-video';
bgVideo.muted = true;
bgVideo.loop = false;
bgVideo.playsInline = true;

bgVideo.setAttribute('playsinline', '');

bgVideo.style.opacity = '0';

bgVideoWrap.appendChild(bgVideo);
bgVideo.addEventListener('ended', () => {


  gsap.to(bgVideo, {
    opacity: 0,
    duration: 0.8,
    ease: 'power2.inOut',

    onComplete: () => {
      window.__introVideoFinished = true;

      /* اقفل فيديو أول صنف نهائياً */
      if (window.CATEGORY_CONFIG?.items?.[0]) {
        window.CATEGORY_CONFIG.items[0].videoSrc = null;
        window.CATEGORY_CONFIG.items[0].video = null;
      }
      
      if (window.ITEM_MEDIA?.chicken?.[0]) {
        window.ITEM_MEDIA.chicken[0].video = null;
      }
      /* الفيديو اتعرض خلاص */
      window.__introVideoFinished = true;
      window.ITEM_MEDIA.chicken[0].video = null;
      bgVideo.pause();
    
      bgVideo.removeAttribute('src');
    
      bgVideo.load();
    
      bgVideo.style.visibility = 'hidden';
    
      /* حدث أول صنف من خلال النظام نفسه */
      setTimeout(() => {
    
        if (window.__catController) {

          window.__catController.currentIndex = -1;
        
          window.__catController.select(0, true);
        
        }
    
      }, 50);
    
    }
    
  });

}, { once:true });

    /* Scrim */
    const scrim = el('div', { className: 'hero-scrim' });

    /* Detail panel — always visible */
    const detail = el('div', { id: 'cat-detail' });
    const cdEyebrow = el('span', { className: 'cd-eyebrow', id: 'cd-eyebrow' });
    cdEyebrow.textContent = CFG.categoryName;
    const cdName = el('h2', { className: 'cd-name', id: 'cd-name' });
    const cdDesc = el('p',  { className: 'cd-desc', id: 'cd-desc' });
    const cdActions = el('div', { className: 'cd-actions' });
    cdActions.style.cssText = 'display:flex;justify-content:center;margin-top:12px;';
    const cdBtn = el('button', { className: 'cd-order-btn', id: 'cd-order-btn' });
    cdBtn.setAttribute('data-en', 'Add to Order');
    cdBtn.setAttribute('data-ar', 'أضف للطلب');
    cdBtn.innerHTML = `<span class="cdbtn-plus" aria-hidden="true">+</span><span class="cdbtn-label" data-en="Add to Order" data-ar="أضف للطلب">Add to Order</span>`;
    cdActions.appendChild(cdBtn);
    detail.appendChild(cdEyebrow);
    detail.appendChild(cdName);
    detail.appendChild(cdDesc);
    detail.appendChild(cdActions);

    heroCol.appendChild(bgCanvas);
    heroCol.appendChild(bgPH);
    heroCol.appendChild(bgVideoWrap);
    heroCol.appendChild(scrim);
    heroCol.appendChild(detail);

    root.appendChild(listCol);
    root.appendChild(heroCol);

    document.body.appendChild(root);

    /* ── Chrome overlay (header, back, lang) ── */
    const chrome = el('div', { id: 'cat-chrome' });

    const backBtn = el('a', { className: 'chr-back', id: 'chr-back', href: '../index.html' });
    backBtn.setAttribute('aria-label', 'Back');
    backBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><polyline points="15 18 9 12 15 6"/></svg>`;

    const logoWrap = el('div', { className: 'chr-logo' });
    const logoCrown = buildCrownSVG('chr-logo-crown');
    const logoName = el('span', { className: 'chr-logo-name' });
    logoName.setAttribute('data-en', 'PRINCESS');
    logoName.setAttribute('data-ar', 'برنسيس');
    logoName.textContent = 'PRINCESS';
    logoWrap.appendChild(logoCrown);
    logoWrap.appendChild(logoName);

    const langBtn = el('button', { className: 'chr-lang', id: 'lang-btn' });
    langBtn.setAttribute('aria-label', 'Switch language');
    langBtn.innerHTML = `<span class="la" id="lang-ar">AR</span><span class="ls">|</span><span class="le" id="lang-en">EN</span>`;

    /* ── Menu button — navigates back to index.html ── */
    const chrRightWrap = el('div', { className: 'chr-right' });

    const menuBtn = el('button', { className: 'chr-menu', id: 'chr-menu' });
    menuBtn.setAttribute('aria-label', 'Back to menu');
    menuBtn.innerHTML = `
      <span class="chr-menu-bars" aria-hidden="true">
        <span></span><span></span><span></span>
      </span>
      <span class="chr-menu-label" data-en="MENU" data-ar="القائمة">MENU</span>`;

    chrRightWrap.appendChild(menuBtn);
    chrRightWrap.appendChild(langBtn);

    chrome.appendChild(backBtn);
    chrome.appendChild(logoWrap);
    chrome.appendChild(chrRightWrap);
    document.body.appendChild(chrome);

    return {
      root, listCol, eyebrow, foodList,
      heroCol, bgLayerA, bgLayerB, bgPH, bpGrad, bpGlow,
      bgVideo, bgVideoWrap, detail,
      cdEyebrow, cdName, cdDesc, cdBtn,
      backBtn, langBtn, menuBtn,
    };
  }

  /* ── DOM helper ── */
  function el(tag, props = {}) {
    const node = document.createElement(tag);
    Object.assign(node, props);
    return node;
  }

  /* ── Crown SVG helper ── */
  function buildCrownSVG(className) {
    const ns  = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', className);
    svg.setAttribute('viewBox', '0 0 120 80');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = `<path d="M10 70L10 40L35 57L60 12L85 57L110 40L110 70Z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round" stroke-linecap="round"/><circle cx="60" cy="12" r="4.5" fill="currentColor"/><circle cx="10" cy="40" r="3" fill="currentColor"/><circle cx="110" cy="40" r="3" fill="currentColor"/><line x1="10" y1="70" x2="110" y2="70" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`;
    return svg;
  }

  /* ══════════════════════════════════════════════════════════════
     THEME ENGINE
     ══════════════════════════════════════════════════════════════ */
  const Theme = (() => {
    const root = document.documentElement;

    function resolveTheme(item) {
      if (item.theme) return item.theme;
      return {
        accent:     CFG.theme.accent     || '#C9A84C',
        accentGlow: CFG.theme.accentGlow || 'rgba(201,168,76,.30)',
        background: CFG.theme.gradient   || 'linear-gradient(135deg,#0a0a0a,#1a1208)',
      };
    }

    function apply(item, DOM, animate) {
      const th = resolveTheme(item);

      /* CSS vars — these drive accent colours on buttons, eyebrow, bars */
      root.style.setProperty('--t-accent', th.accent);
      root.style.setProperty('--t-glow',   th.accentGlow);
      root.style.setProperty('--t-bg',     th.background);

      /* Placeholder gradient */
      if (DOM.bpGrad) DOM.bpGrad.style.background = th.background;

      /* Glow orb — cross-fade to new colour with a brief brightness pulse.
         This mirrors the satisfying "reaction" feel of index hero transitions. */
      if (DOM.bpGlow && animate) {
        gsap.killTweensOf(DOM.bpGlow);
        gsap.to(DOM.bpGlow, {
          opacity: 0, duration: 0.15, ease: 'power2.in',
          onComplete: () => {
            DOM.bpGlow.style.background =
              `radial-gradient(circle, ${th.accentGlow} 0%, transparent 70%)`;
            gsap.to(DOM.bpGlow, { opacity: 1, duration: 0.45, ease: 'expo.out' });
          },
        });
      } else if (DOM.bpGlow) {
        DOM.bpGlow.style.background =
          `radial-gradient(circle, ${th.accentGlow} 0%, transparent 70%)`;
      }
    }

    return { resolveTheme, apply };
  })();

  /* ══════════════════════════════════════════════════════════════
     MEDIA ENGINE  —  image / video / placeholder
     ══════════════════════════════════════════════════════════════ */
  const Media = (() => {
    let layerAEl, layerBEl, bgPHEl, bgVideoEl, bgVideoWrapEl;
    let activeLayer = 'A'; // which layer is currently "front"

    function init(DOM) {
      layerAEl      = DOM.bgLayerA;
      layerBEl      = DOM.bgLayerB;
      bgPHEl        = DOM.bgPH;
      bgVideoEl     = DOM.bgVideo;
      bgVideoWrapEl = DOM.bgVideoWrap;

      /* Layer A starts fully opaque, Layer B transparent */
      gsap.set(layerAEl, { opacity: 1 });
      gsap.set(layerBEl, { opacity: 0 });
    }

    /* Resolve media type for an item */
    function resolve(item) {
      if (item.video && item.video.trim()) return { type: 'video', src: item.video.trim() };
      if (item.image && item.image.trim()) return { type: 'image', src: item.image.trim() };
      return { type: 'placeholder' };
    }

    /* Apply to a specific bg-layer element */
    function paintLayer(layerEl, media) {
      return new Promise(resolve => {
        if (media.type === 'image') {
          const img = new Image();
          img.onload = () => {
            layerEl.style.backgroundImage = `url('${media.src}')`;
            resolve(true);
          };
          img.onerror = () => resolve(false); /* fallback: paint nothing, placeholder shows */
          img.src = media.src;
        } else {
          layerEl.style.backgroundImage = '';
          resolve(false);
        }
      });
    }
/* Main transition — cross-fade background layers */
function transition(item, animate) {

  let media = resolve(item);

  const incoming = activeLayer === 'A' ? layerBEl : layerAEl;
  const outgoing = activeLayer === 'A' ? layerAEl : layerBEl;

  /* لو الفيديو اشتغل قبل كده حول أول عنصر لصورة */
  if (
    media.type === 'video' &&
    window.__introVideoFinished &&
    item.image
  ) {
    media = {
      type: 'image',
      src: item.image
    };
  }
/* Video handling */
if (media.type === 'video') {

  /* الفيديو يشتغل مرة واحدة فقط طول عمر الصفحة */
  if (
    window.__introVideoStarted &&
    item.image
  ) {

    media = {
      type: 'image',
      src: item.image
    };

  } else {

    window.__introVideoStarted = true;

    bgVideoEl.src = '';
    bgVideoEl.src = media.src;

    bgVideoEl.style.display = '';
    bgVideoEl.style.opacity = '0';

    bgVideoEl.load();

    bgVideoEl.play().then(() => {

      gsap.to(bgVideoEl, {
        opacity: 1,
        duration: 0.7,
        ease: 'power2.inOut'
      });

    }).catch(() => {

      showPlaceholder();

    });

    showPlaceholder(false);

    return;
  }
}
  

  /* Stop video if switching away */
  if (!bgVideoEl.paused) {

    gsap.to(bgVideoEl, {
      opacity: 0,
      duration: 0.4,
      ease: 'power2.in',

      onComplete: () => {

        bgVideoEl.pause();
        bgVideoEl.src = '';

      }
    });

  }

  /* Image or placeholder */
  if (media.type === 'image') {

    paintLayer(incoming, media).then(loaded => {

      if (!loaded) {
        showPlaceholder();
        return;
      }

      showPlaceholder(false);

      if (!animate) {

        gsap.set(incoming, { opacity: 1 });
        gsap.set(outgoing, { opacity: 0 });

        activeLayer = activeLayer === 'A'
          ? 'B'
          : 'A';

        return;
      }

      gsap.killTweensOf([incoming, outgoing]);

      gsap.to(incoming, {
        opacity: 1,
        duration: 0.5,
        ease: 'power2.inOut'
      });

      gsap.to(outgoing, {
        opacity: 0,
        duration: 0.5,
        ease: 'power2.inOut',

        onComplete: () => {

          outgoing.style.backgroundImage = '';

          activeLayer = activeLayer === 'A'
            ? 'B'
            : 'A';

        }
      });

    });

  } else {

    /* Placeholder */
    showPlaceholder(true, animate);

  }
}

    function showPlaceholder(show = true, animate = false) {
      if (!bgPHEl) return;
      if (show) {
        bgPHEl.style.display = 'flex';
        if (animate) {
          gsap.fromTo(bgPHEl, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power2.out' });
        } else {
          gsap.set(bgPHEl, { opacity: 1 });
        }
        /* Fade out image layers behind placeholder */
        gsap.to([layerAEl, layerBEl], { opacity: 0, duration: 0.5, ease: 'power2.inOut' });
      } else {
        gsap.to(bgPHEl, { opacity: 0, duration: 0.4, ease: 'power2.in',
          onComplete: () => { bgPHEl.style.display = 'none'; }
        });
      }
    }

    return { init, transition };
  })();

  /* ══════════════════════════════════════════════════════════════
     DETAIL ENGINE  —  title + description update, always visible
     ══════════════════════════════════════════════════════════════ */
  const Detail = (() => {
    let nameEl, descEl, eyebrowEl;

    function init(DOM) {
      nameEl    = DOM.cdName;
      descEl    = DOM.cdDesc;
      eyebrowEl = DOM.cdEyebrow;

      /* Ensure both are fully visible from the start — no opacity manipulation */
      gsap.set([nameEl, descEl], { opacity: 1, y: 0, clearProps: 'all' });
    }

    function update(item, animate) {
      const l      = getLang();
      const name   = l === 'ar' ? (item.ar || item.en) : item.en;
      const desc   = l === 'ar' ? (item.descAr || item.descEn || '') : (item.descEn || '');
      const cat    = l === 'ar' ? (CFG.categoryNameAr || CFG.categoryName) : CFG.categoryName;

      /* Sync data attributes for lang.js */
      applyLangAttr(nameEl, item.en, item.ar);
      applyLangAttr(descEl, item.descEn || '', item.descAr || item.descEn || '');

      if (!animate) {
        nameEl.textContent = name;
        descEl.textContent = desc;
        eyebrowEl.textContent = cat;
        return;
      }

      /* Crossfade: fade text out, swap, fade back in */
      gsap.killTweensOf([nameEl, descEl]);
      gsap.to([nameEl, descEl], {
        opacity: 0, y: -5,
        duration: 0.14, ease: 'power2.in',
        onComplete: () => {
          nameEl.textContent = name;
          descEl.textContent = desc;
          eyebrowEl.textContent = cat;
          gsap.to([nameEl, descEl], {
            opacity: 1, y: 0,
            duration: 0.28, ease: 'expo.out',
          });
        }
      });
    }

    return { init, update };
  })();

  /* ══════════════════════════════════════════════════════════════
     LIST ENGINE  —  food item list + active state
     ══════════════════════════════════════════════════════════════ */
  const List = (() => {
    let items = [];
    let listEl;
    let currentIndex = -1;
    let onSelect;

    function build(DOM, selectCallback) {
      listEl   = DOM.foodList;
      onSelect = selectCallback;

      CFG.items.forEach((item, i) => {
        const li = document.createElement('li');
        li.className = 'fl-item';
        li.dataset.index = i;

        const nameSpan = document.createElement('span');
        nameSpan.className = 'fl-name';
        applyLangAttr(nameSpan, item.en, item.ar);
        nameSpan.textContent = item.en;

        li.appendChild(nameSpan);

        li.addEventListener('click', () => {
          if (i !== currentIndex) onSelect(i);
        });

        /* Hover — subtle brightness lift */
        li.addEventListener('mouseenter', () => {
          if (i === currentIndex) return;
          gsap.to(nameSpan, { opacity: 0.75, x: 4, duration: 0.2, ease: 'power2.out' });
        });
        li.addEventListener('mouseleave', () => {
          if (i === currentIndex) return;
          gsap.to(nameSpan, { opacity: 0.4, x: 0, duration: 0.2, ease: 'power2.in' });
        });

        listEl.appendChild(li);
        items.push({ li, nameSpan });
      });
    }

    function setActive(index, animate) {
      const prev = currentIndex;
      currentIndex = index;

      items.forEach(({ li, nameSpan }, i) => {
        const isActive = i === index;
        li.classList.toggle('is-active', isActive);

        if (!animate) {
          gsap.set(nameSpan, { opacity: isActive ? 1 : 0.4, x: isActive ? 6 : 0 });
          /* Active bar — just set it */
          const bar = li.querySelector('::before'); /* can't target pseudo via JS */
          /* Use a data-attr to let CSS ::before transition be handled by GSAP on the li */
          return;
        }

        if (isActive) {
          /* Slide in and brighten — expo.out matches index motion language */
          gsap.to(nameSpan, { opacity: 1, x: 6, duration: 0.28, ease: 'expo.out' });
        } else if (i === prev) {
          /* Slide back out */
          gsap.to(nameSpan, { opacity: 0.4, x: 0, duration: 0.2, ease: 'power2.in' });
        }
      });

      /* Scroll active item into view on mobile */
      if (items[index]) {
        items[index].li.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }

    function refreshLang() {
      const l = getLang();
      items.forEach(({ nameSpan }, i) => {
        const item = CFG.items[i];
        nameSpan.textContent = l === 'ar' ? (item.ar || item.en) : item.en;
      });
    }

    return { build, setActive, refreshLang };
  })();

  /* ══════════════════════════════════════════════════════════════
     ORDER SYSTEM
     ══════════════════════════════════════════════════════════════ */
  const OrderSys = (() => {
    let items = JSON.parse(localStorage.getItem('princess-order') || '[]');
    let currentCat = CFG.categoryName;
    let currentItemIndex = 0;

    const persist = () => localStorage.setItem('princess-order', JSON.stringify(items));

    /* Persist the current category page URL so Edit Order can navigate back */
    const savePageRef = () =>
      localStorage.setItem('princess-last-page', window.location.href);

    function count() { return items.reduce((s, i) => s + i.qty, 0); }

    /* ── Update the small cart circle button ── */
    function updateCartBtn() {
      const btn   = document.getElementById('cart-btn');
      const badge = document.getElementById('cart-count');
      const total = count();
      if (badge) badge.textContent = total;
      if (btn)  btn.style.display  = total > 0 ? 'flex' : 'none';
    }

    /* ── Tiny toast: ✓ Added to Order ── */
    function showToast() {
      let toast = document.getElementById('order-toast');
      if (!toast) return;

      /* Cancel any running hide tween so rapid taps restart cleanly */
      gsap.killTweensOf(toast);
      toast.style.opacity = '0';
      toast.style.display = 'flex';

      gsap.fromTo(toast,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.22, ease: 'expo.out',
          onComplete: () => {
            gsap.to(toast, {
              opacity: 0, y: -6, duration: 0.3, ease: 'power2.in', delay: 1.2,
              onComplete: () => { toast.style.display = 'none'; }
            });
          }
        }
      );
    }

    function addItem(name, cat) {
      const ex = items.find(i => i.name === name && i.cat === cat);
      if (ex) { ex.qty++; } else { items.push({ id: Date.now().toString(36), name, cat, qty: 1 }); }
      persist();
      updateCartBtn();
      showToast();
      /* Bounce the cart button for tactile feedback */
      const btn = document.getElementById('cart-btn');
      if (btn) gsap.fromTo(btn, { scale: 1.28 }, { scale: 1, duration: 0.45, ease: 'back.out(2.5)' });
    }

    function renderDrawer() {
      const listEl   = document.getElementById('od-list-inner');
      const emptyEl  = document.getElementById('od-empty');
      const footerEl = document.getElementById('od-footer');
      const countEl  = document.getElementById('od-total');
      if (!listEl) return;

      listEl.querySelectorAll('.od-row').forEach(r => r.remove());
      const total = count();
      if (emptyEl)  emptyEl.style.display  = total === 0 ? 'flex' : 'none';
      if (footerEl) footerEl.style.display = total  > 0 ? 'block' : 'none';
      if (countEl)  countEl.textContent    = total;

      items.forEach(item => {
        const row = document.createElement('div');
        row.className = 'od-row';
        row.innerHTML = `
          <div class="or-info">
            <span class="or-cat">${item.cat}</span>
            <span class="or-name">${item.name}</span>
          </div>
          <div class="or-qty">
            <button class="qty-btn" data-id="${item.id}" data-d="-1">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" data-id="${item.id}" data-d="1">+</button>
          </div>
          <button class="or-remove" data-id="${item.id}" aria-label="Remove">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14H6L5 6M10 11v6M14 11v6M9 6V4h6v2"/>
            </svg>
          </button>`;
        row.querySelectorAll('[data-d]').forEach(btn => {
          btn.addEventListener('click', () => changeQty(btn.dataset.id, parseInt(btn.dataset.d)));
        });
        row.querySelector('.or-remove').addEventListener('click', () => removeItem(item.id));
        listEl.insertBefore(row, emptyEl);
      });
    }

    function changeQty(id, delta) {
      const it = items.find(i => i.id === id);
      if (!it) return;
      it.qty += delta;
      if (it.qty <= 0) items = items.filter(i => i.id !== id);
      persist(); renderDrawer(); updateCartBtn();
    }

    function removeItem(id) {
      items = items.filter(i => i.id !== id);
      persist(); renderDrawer(); updateCartBtn();
    }

    function openDrawer() {
      renderDrawer();
      const drawer = document.getElementById('order-drawer');
      if (!drawer) return;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
    }

    function closeDrawer() {
      const drawer = document.getElementById('order-drawer');
      if (!drawer) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
    }

    function finishOrder() {
      closeDrawer();
      const oss = document.getElementById('oss');
      if (!oss) return;
      const num = 2000 + Math.floor(Math.random() * 999);
      const numEl = document.getElementById('oss-num');
      const l = getLang();
      if (numEl) numEl.textContent = (l === 'ar' ? 'طلب #' : 'Order #') + num;

      /* Snapshot items and page reference BEFORE clearing,
         so Edit Order can restore them */
      const snapshot = JSON.parse(JSON.stringify(items));
      localStorage.setItem('princess-order-snapshot', JSON.stringify(snapshot));
      savePageRef();

      const ossItems = document.getElementById('oss-items');
      if (ossItems) {
        ossItems.innerHTML = snapshot.map(i =>
          `<div class="oss-item"><span class="oss-iname">${i.name}</span><span class="oss-iqty">×${i.qty}</span></div>`
        ).join('');
      }

      oss.style.display = 'flex';
      gsap.from('.oss-inner', { opacity: 0, scale: 0.92, y: 20, duration: 0.65, ease: 'expo.out' });
      /* Clear active order — snapshot is preserved in localStorage */
      items = []; persist(); updateCartBtn();
    }

    function buildDrawer() {
      /* Build the drawer HTML */
      const drawer = document.createElement('div');
      drawer.id = 'order-drawer';
      drawer.setAttribute('aria-hidden', 'true');
      drawer.setAttribute('role', 'dialog');
      drawer.setAttribute('aria-label', 'Your order');
      drawer.innerHTML = `
        <div class="od-backdrop" id="od-backdrop"></div>
        <div class="od-panel">
          <div class="od-handle"></div>
          <div class="od-header">
            <h3 class="od-title" data-en="Your Order" data-ar="طلبك">Your Order</h3>
            <button class="od-close" id="od-close" aria-label="Close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
          <div class="od-list" id="od-list-inner">
            <div class="od-empty" id="od-empty">
              <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1">
                <circle cx="32" cy="32" r="28" stroke-dasharray="4 3"/>
                <path d="M24 28h16M24 34h16M24 40h10"/>
              </svg>
              <p data-en="Your order is empty" data-ar="طلبك فارغ">Your order is empty</p>
              <span data-en="Browse our menu to add items" data-ar="تصفح قائمتنا لإضافة أصناف">Browse our menu to add items</span>
            </div>
          </div>
          <div class="od-footer" id="od-footer" style="display:none">
            <div class="od-totals">
              <span data-en="Total items" data-ar="إجمالي الأصناف">Total items</span>
              <span id="od-total">0</span>
            </div>
            <button class="od-finish" id="od-finish" data-en="Finish Order" data-ar="إنهاء الطلب">Finish Order</button>
          </div>
        </div>`;
      document.body.appendChild(drawer);

      document.getElementById('od-backdrop').addEventListener('click', closeDrawer);
      document.getElementById('od-close').addEventListener('click', closeDrawer);
      document.getElementById('od-finish').addEventListener('click', finishOrder);
    }

    function buildSummaryScreen() {
      const oss = document.createElement('div');
      oss.id = 'oss';
      oss.setAttribute('role', 'dialog');
      oss.setAttribute('aria-label', 'Order confirmed');
      oss.style.display = 'none';
      oss.innerHTML = `
        <div class="oss-bg-glow"></div>
        <div class="oss-inner">
          <svg class="oss-crown" viewBox="0 0 120 80" fill="none" aria-hidden="true">
            <path d="M10 70L10 40L35 57L60 12L85 57L110 40L110 70Z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
            <circle cx="60" cy="12" r="4.5" fill="currentColor"/>
            <circle cx="10" cy="40" r="3" fill="currentColor"/>
            <circle cx="110" cy="40" r="3" fill="currentColor"/>
            <line x1="10" y1="70" x2="110" y2="70" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <h2 class="oss-heading" data-en="Order Confirmed" data-ar="تم تأكيد الطلب">Order Confirmed</h2>
          <div class="oss-num" id="oss-num">Order #2048</div>
          <div class="oss-div"></div>
          <div class="oss-items" id="oss-items"></div>
          <div class="oss-msg-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
            </svg>
            <p class="oss-msg" data-en="Please show this screen to your waiter." data-ar="من فضلك أظهر هذه الشاشة للنادل.">
              Please show this screen to your waiter.
            </p>
          </div>
          <div class="oss-actions">
            <button class="oss-edit" id="oss-edit" data-en="Edit Order" data-ar="تعديل الطلب">Edit Order</button>
            <button class="oss-new"  id="oss-new"  data-en="New Order"  data-ar="طلب جديد">New Order</button>
          </div>
        </div>`;
      document.body.appendChild(oss);

      /* ── Edit Order: restore snapshot → navigate back to last page ── */
      document.getElementById('oss-edit').addEventListener('click', () => {
        const snapshot = localStorage.getItem('princess-order-snapshot');
        const lastPage = localStorage.getItem('princess-last-page');
        if (snapshot) {
          /* Restore the order from snapshot */
          localStorage.setItem('princess-order', snapshot);
          /* Clear snapshot so a second Edit Order doesn't re-restore stale data */
          localStorage.removeItem('princess-order-snapshot');
        }
        if (lastPage && lastPage !== window.location.href) {
          /* Navigate back to the category page the user was on */
          const trans = document.getElementById('page-trans');
          if (trans) {
            trans.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#080808;opacity:0;pointer-events:all;';
            gsap.to(trans, { opacity: 1, duration: 0.35, ease: 'power2.in',
              onComplete: () => { window.location.href = lastPage; }
            });
          } else {
            window.location.href = lastPage;
          }
        } else {
          /* Already on the correct page — just hide the summary and reopen drawer */
          oss.style.display = 'none';
          /* Re-read restored items from localStorage into OrderSys */
          items = JSON.parse(localStorage.getItem('princess-order') || '[]');
          persist();
          updateCartBtn();
          renderDrawer();
          openDrawer();
        }
      });

      /* ── New Order: full reset, clear everything ── */
      document.getElementById('oss-new').addEventListener('click', () => {
        oss.style.display = 'none';
        localStorage.removeItem('princess-order-snapshot');
        localStorage.removeItem('princess-last-page');
        /* items already cleared in finishOrder — nothing more needed */
      });
    }

    /* ── Build toast notification element ── */
    function buildToast() {
      const toast = document.createElement('div');
      toast.id = 'order-toast';
      toast.style.display = 'none';
      toast.innerHTML = `
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="7" stroke="currentColor" stroke-width="1.2"/>
          <polyline points="5,8.5 7,10.5 11,6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span data-en="Added to order" data-ar="أُضيف للطلب">Added to order</span>`;
      document.body.appendChild(toast);
    }

    /* ── Build small circular cart button ── */
    function buildCartBtn() {
      const btn = document.createElement('button');
      btn.id = 'cart-btn';
      btn.setAttribute('aria-label', 'View order');
      btn.style.display = 'none';
      btn.innerHTML = `
        <svg class="cart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 01-8 0"/>
        </svg>
        <span class="cart-count" id="cart-count">0</span>`;
      btn.addEventListener('click', openDrawer);
      document.body.appendChild(btn);
    }

    function init(cdBtn) {
      buildToast();
      buildCartBtn();
      buildDrawer();
      buildSummaryScreen();
      updateCartBtn();   /* show cart if items exist from a prior session */

      cdBtn.addEventListener('click', () => {
        const item = CFG.items[currentItemIndex];
        if (!item) return;
        const l    = getLang();
        const name = l === 'ar' ? (item.ar || item.en) : item.en;
        addItem(name, currentCat);
      });
    }

    function setCurrentIndex(i) { currentItemIndex = i; }

    return { init, setCurrentIndex };
  })();

  /* ══════════════════════════════════════════════════════════════
     AI WIDGET WIRING
     ══════════════════════════════════════════════════════════════ */
  function buildAIWidget() {
    /* Only build if ai-widget.js hasn't already built it */
    if (document.getElementById('ai-widget')) return;
    const wrap = document.createElement('div');
    wrap.id = 'ai-widget';
    wrap.innerHTML = `
      <div id="ai-bubble" style="display:none">
        <div style="position:absolute;bottom:-5px;right:20px;width:10px;height:10px;background:var(--glass-bg);border-right:1px solid var(--glass-border);border-bottom:1px solid var(--glass-border);transform:rotate(45deg);"></div>
        <p id="aib-text"></p>
        <button id="aib-close" aria-label="Dismiss">×</button>
      </div>
      <div class="ai-controls">
        <button id="audio-btn" aria-label="Toggle audio">
          <svg class="audio-on" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
            <path d="M15.54 8.46a5 5 0 010 7.07"/><path d="M19.07 4.93a10 10 0 010 14.14"/>
          </svg>
          <svg class="audio-off" style="display:none" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
            <line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>
          </svg>
        </button>
        <button id="ai-btn" aria-label="Princess AI">
          <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <circle cx="18" cy="18" r="15" stroke="currentColor" stroke-width="1.2"/>
            <path d="M11 22Q18 13 25 22" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linecap="round"/>
            <circle cx="13.5" cy="16.5" r="1.8" fill="currentColor" opacity=".85"/>
            <circle cx="22.5" cy="16.5" r="1.8" fill="currentColor" opacity=".85"/>
          </svg>
          <span class="ai-orb-label" aria-hidden="true">AI</span>
        </button>
      </div>`;
    document.body.appendChild(wrap);
  }

  /* ══════════════════════════════════════════════════════════════
     LANGUAGE WIRE-UP
     ══════════════════════════════════════════════════════════════ */
  function wireLang(DOM) {
    function applyLang(l) {
      document.documentElement.setAttribute('lang', l);
      document.documentElement.setAttribute('dir', l === 'ar' ? 'rtl' : 'ltr');
      document.documentElement.setAttribute('data-lang', l);
      localStorage.setItem('princess-lang', l);

      /* Update all data-en / data-ar elements */
      document.querySelectorAll('[data-en],[data-ar]').forEach(el => {
        const txt = el.getAttribute('data-' + l);
        if (txt !== null) el.textContent = txt;
      });

      const arEl = document.getElementById('lang-ar');
      const enEl = document.getElementById('lang-en');
      if (arEl) arEl.classList.toggle('on', l === 'ar');
      if (enEl) enEl.classList.toggle('on', l === 'en');

      List.refreshLang();
      Detail.update(CFG.items[controller.currentIndex], false);
    }

    const saved = localStorage.getItem('princess-lang') || 'en';

    const btn = document.getElementById('lang-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-lang') || 'en';
        applyLang(cur === 'en' ? 'ar' : 'en');
      });
      document.getElementById('lang-ar')?.addEventListener('click', e => { e.stopPropagation(); applyLang('ar'); });
      document.getElementById('lang-en')?.addEventListener('click', e => { e.stopPropagation(); applyLang('en'); });
    }

    applyLang(saved);
  }

  /* ══════════════════════════════════════════════════════════════
     KEYBOARD NAVIGATION
     ══════════════════════════════════════════════════════════════ */
  function wireKeyboard() {
    document.addEventListener('keydown', e => {
      const max = CFG.items.length - 1;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight')
        controller.select(Math.min(controller.currentIndex + 1, max));
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft')
        controller.select(Math.max(controller.currentIndex - 1, 0));
    });
  }

  /* ══════════════════════════════════════════════════════════════
     BACK BUTTON  — cinematic page transition out
     ══════════════════════════════════════════════════════════════ */
  /* Navigate to a URL with a black fade transition */
  function navigateTo(url) {
    const trans = document.getElementById('page-trans');
    if (trans) {
      trans.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#080808;opacity:0;pointer-events:all;';
      gsap.to(trans, { opacity: 1, duration: 0.38, ease: 'power2.in',
        onComplete: () => { window.location.href = url; }
      });
    } else {
      window.location.href = url;
    }
  }

  function wireBack(backBtn) {
    backBtn.addEventListener('click', e => {
      e.preventDefault();
      navigateTo('../index.html');
    });
  }

  /* ── CATEGORY MENU OVERLAY ──────────────────────────────────────
     Identical experience to the index.html MenuOverlay.
     Builds #cat-menu-overlay into the page body on first open.
     Uses the same CATEGORIES data, same GSAP stagger, same CSS classes
     (mo-*, cat-item) that index.html uses — so the style matches exactly.
  ──────────────────────────────────────────────────────────────── */
  const CatMenu = (() => {
    const CATEGORIES = [
      { id:'soups',        en:'Soups',                 ar:'شوربات',            icon:'🍲', color:'#C9843A', page:'soups.html'        },
      { id:'salads',       en:'Salads',                ar:'سلطات',             icon:'🥗', color:'#5A9E4A', page:'salads.html'       },
      { id:'oriental',     en:'Oriental & Casseroles', ar:'أطباق شرقية',       icon:'🫕', color:'#B5451A', page:'oriental.html'     },
      { id:'chicken',      en:'Chicken',               ar:'دجاج',              icon:'🍗', color:'#D4A232', page:'chicken.html'      },
      { id:'beef',         en:'Beef',                  ar:'لحوم',              icon:'🥩', color:'#8B1A1A', page:'beef.html'         },
      { id:'seafood',      en:'Seafood',               ar:'مأكولات بحرية',     icon:'🦐', color:'#1A6E8B', page:'seafood.html'      },
      { id:'sandwiches',   en:'Sandwiches',            ar:'سندويشات',          icon:'🥙', color:'#A07840', page:'sandwiches.html'   },
      { id:'desserts',     en:'Desserts',              ar:'حلويات',            icon:'🍫', color:'#7B3F00', page:'desserts.html'     },
      { id:'pizza',        en:'Pizza',                 ar:'بيتزا',             icon:'🍕', color:'#C0392B', page:'pizza.html'        },
      { id:'feteer',       en:'Feteer',                ar:'فطير',              icon:'🫓', color:'#C8A44A', page:'feteer.html'       },
      { id:'fresh-juices', en:'Fresh Juices',          ar:'عصائر طازجة',       icon:'🍊', color:'#E8832A', page:'fresh-juices.html' },
      { id:'smoothies',    en:'Smoothies',             ar:'سموذي',             icon:'🥤', color:'#8B44A8', page:'smoothies.html'    },
      { id:'milkshakes',   en:'Milkshakes',            ar:'ميلك شيك',          icon:'🧋', color:'#D46EA0', page:'milkshakes.html'   },
      { id:'iced-drinks',  en:'Iced Drinks',           ar:'مشروبات مثلجة',     icon:'🧊', color:'#2A8EC8', page:'iced-drinks.html'  },
      { id:'hot-drinks',   en:'Hot Drinks',            ar:'مشروبات ساخنة',     icon:'☕', color:'#6B3E26', page:'hot-drinks.html'   },
    ];

    let overlay = null;
    let grid    = null;
    let isOpen  = false;
    let built   = false;

    function build() {
      /* Build once */
      overlay = document.createElement('div');
      overlay.id = 'cat-menu-overlay';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-label', 'Menu');
      overlay.setAttribute('aria-hidden', 'true');
      overlay.innerHTML = `
        <div class="mo-backdrop" id="cmo-backdrop"></div>
        <div class="mo-grain" aria-hidden="true"></div>
        <div class="mo-panel">
          <button class="mo-close" id="cmo-close" aria-label="Close menu">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
          <div class="mo-header">
            <span class="mo-eyebrow" data-en="EXPLORE" data-ar="استكشف">EXPLORE</span>
            <h2 class="mo-title" data-en="Our Menu" data-ar="قائمتنا">Our Menu</h2>
          </div>
          <nav class="mo-grid" id="cmo-grid" aria-label="Menu categories"></nav>
        </div>`;
      document.body.appendChild(overlay);

      grid = overlay.querySelector('#cmo-grid');

      /* Close handlers */
      overlay.querySelector('#cmo-close').addEventListener('click', close);
      overlay.querySelector('#cmo-backdrop').addEventListener('click', close);
      overlay.addEventListener('click', e => {
        if (e.target === overlay) close();
      });
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && isOpen) close();
      });
    }

    function buildGrid() {
      if (built) return;
      built = true;
      const l = getLang();
      CATEGORIES.forEach(cat => {
        const btn = document.createElement('button');
        btn.className = 'cat-item';
        btn.style.setProperty('--cat-accent', cat.color);
        btn.setAttribute('data-id', cat.id);
        btn.innerHTML = `<span class="cat-icon" aria-hidden="true">${cat.icon}</span><span class="cat-name" data-en="${cat.en}" data-ar="${cat.ar}">${l === 'ar' ? cat.ar : cat.en}</span>`;
        btn.addEventListener('click', () => navigatePage(cat.page));
        grid.appendChild(btn);
      });
    }

    function open() {
      if (!overlay) build();
      if (isOpen) return;
      isOpen = true;
      buildGrid();

      /* Re-apply current language to overlay items */
      const l = getLang();
      overlay.querySelectorAll('[data-en],[data-ar]').forEach(el => {
        const txt = el.getAttribute('data-' + l);
        if (txt !== null) el.textContent = txt;
      });

      overlay.classList.add('is-open');
      overlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      /* Stagger items in — same as index.html MenuOverlay.open() */
      const catItems = grid.querySelectorAll('.cat-item');
      gsap.fromTo(catItems,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, stagger: 0.04, duration: 0.55, ease: 'expo.out', delay: 0.15 }
      );
    }

    function close() {
      if (!isOpen) return;
      isOpen = false;
      const catItems = grid ? grid.querySelectorAll('.cat-item') : [];
      gsap.to(catItems, {
        opacity: 0, y: -10, stagger: 0.025, duration: 0.3, ease: 'power2.in',
        onComplete: () => {
          overlay.classList.remove('is-open');
          overlay.setAttribute('aria-hidden', 'true');
          document.body.style.overflow = '';
        }
      });
    }

    function navigatePage(page) {
      close();
      const trans = document.getElementById('page-trans');
      if (trans) {
        trans.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#080808;opacity:0;pointer-events:all;';
        gsap.to(trans, { opacity: 1, duration: 0.35, ease: 'power2.in',
          onComplete: () => { window.location.href = page; }
        });
      } else {
        window.location.href = page;
      }
    }

    return { open, close };
  })();

  function wireMenuBtn(menuBtn) {
    if (!menuBtn) return;
    menuBtn.addEventListener('click', () => CatMenu.open());
  }

  /* ══════════════════════════════════════════════════════════════
     CONTROLLER  —  orchestrates all engines
     ══════════════════════════════════════════════════════════════ */
  const controller = {
    currentIndex: 0,

    select(index, animate = true) {
      if (index === this.currentIndex && animate) return;
      if (index < 0 || index >= CFG.items.length) return;

      this.currentIndex = index;
      const item = CFG.items[index];

      /* 1. List highlight */
      List.setActive(index, animate);

      /* 2. Theme */
      Theme.apply(item, this.DOM, animate);

      /* 3. Media */
      Media.transition(item, animate);

      /* 4. Detail text */
      Detail.update(item, animate);

      /* 5. Order button context */
      OrderSys.setCurrentIndex(index);
    },

    DOM: null,
  };

  /* ══════════════════════════════════════════════════════════════
     ENTRANCE ANIMATION
     ══════════════════════════════════════════════════════════════ */
  function runEntrance(DOM) {
    /* ── Fade out the page-trans overlay, same as index SiteReveal ── */
    const trans = document.getElementById('page-trans');
    if (trans) {
      gsap.to(trans, {
        opacity: 0, duration: 0.7, ease: 'power2.inOut',
        onComplete: () => {
          trans.style.display      = 'none';
          trans.style.pointerEvents = 'none';
        },
      });
    }

    /* ── GSAP timeline — mirrors index.html SiteReveal motion language ──
       Chrome enters first (like #site-header in index), then content
       staggers in exactly like .hc-eyebrow / .hc-title / .hc-sub.
       Easing: expo.out throughout — same as index.
    ── */
    const tl = gsap.timeline();

    /* Chrome header — like site-header in index: opacity+y, expo.out, t=0 */
    tl.fromTo('#cat-chrome',
      { opacity: 0, y: -14 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out' },
      0
    );

    /* Category eyebrow — like .hc-eyebrow: small y, expo.out, slight delay */
    tl.fromTo(DOM.eyebrow,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'expo.out' },
      0.25
    );

    /* Food list items — stagger from left, expo.out, like category grid items */
    const listItems = document.querySelectorAll('.fl-item');
    tl.fromTo(listItems,
      { opacity: 0, x: -20 },
      {
        opacity: 1, x: 0,
        stagger: 0.05, duration: 0.65, ease: 'expo.out',
        onComplete: () => List.setActive(controller.currentIndex, false),
      },
      0.3
    );

    /* Detail panel — like .hc-title: larger y offset, expo.out */
    tl.fromTo(DOM.detail,
      { opacity: 0, y: 28 },
      {
        opacity: 1, y: 0, duration: 0.85, ease: 'expo.out',
        onComplete: () => gsap.set(DOM.detail, { clearProps: 'transform' }),
      },
      0.45
    );

    /* AI widget — last, like in index SiteReveal */
    const aiWidget = document.getElementById('ai-widget');
    if (aiWidget) {
      tl.fromTo(aiWidget,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out' },
        0.55
      );
    }
  }

  /* ══════════════════════════════════════════════════════════════
     CATEGORY LOADER
     Same visual experience as the index.html loading screen.
     - Builds the overlay in JS (no HTML changes needed).
     - Animates crown logo + progress bar — identical timing/style.
     - After ~2.6 s fades out and calls runEntrance(DOM).
     ══════════════════════════════════════════════════════════════ */
  /* ══════════════════════════════════════════════════════════════
     CATEGORY LOADER
     Uses the existing #page-trans overlay (already opaque, z-index
     9999, covers everything) as the loading screen container.
     Injects the EXACT same HTML markup and runs the EXACT same GSAP
     calls as the Loader in index.html. No new elements, no z-index
     conflicts. Fades #page-trans out when done, then calls
     runEntrance(DOM) — same pattern as index.html SiteReveal.run().
     ══════════════════════════════════════════════════════════════ */
  const CategoryLoader = (() => {

    const MSGS_EN = ['Preparing your experience…', 'Warming the grill…', 'Almost ready…'];
    const MSGS_AR = ['نجهز تجربتك…', 'نسخن الشواية…', 'جاهزين في لحظة…'];

    function run(DOM) {
      /* ── Session-once guard ──────────────────────────────────────
         sessionStorage is cleared on real page refresh, so refresh
         always shows the loader. Normal back/forward navigation within
         the same tab session skips it — no repeated loading screens.
      ──────────────────────────────────────────────────────────── */
      const SESSION_KEY = 'princess-cat-loaded';
      if (sessionStorage.getItem(SESSION_KEY)) {
        /* Already loaded this session — go straight to entrance */
        const overlay = document.getElementById('page-trans');
        if (overlay) {
          gsap.to(overlay, {
            opacity: 0, duration: 0.55, ease: 'power2.inOut',
            onComplete: () => {
              overlay.style.display = 'none';
              overlay.style.pointerEvents = 'none';
              runEntrance(DOM);
            },
          });
        } else {
          runEntrance(DOM);
        }
        return;
      }
      sessionStorage.setItem(SESSION_KEY, '1');

      /* Use #page-trans — it already exists, is fully opaque (#080808),
         and has z-index:9999. Re-purpose it as the loading screen. */
      let overlay = document.getElementById('page-trans');
      if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'page-trans';
        document.body.prepend(overlay);
      }

      /* Configure as flex loading container */
      overlay.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#080808;pointer-events:all;opacity:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:40px;overflow:hidden;';

      /* Inject EXACT same HTML as index.html #loading */
      overlay.innerHTML = `
        <div class="ls-orb ls-orb1"></div>
        <div class="ls-orb ls-orb2"></div>
        <div class="ls-logo-wrap" id="ls-logo">
          <div class="ls-crown-wrap">
            <div class="ls-crown-ring"></div>
            <svg class="ls-crown" viewBox="0 0 120 80" fill="none" aria-hidden="true">
              <path d="M10 70L10 40L35 57L60 12L85 57L110 40L110 70Z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
              <circle cx="60" cy="12" r="4.5" fill="currentColor"/>
              <circle cx="10" cy="40" r="3" fill="currentColor"/>
              <circle cx="110" cy="40" r="3" fill="currentColor"/>
              <line x1="10" y1="70" x2="110" y2="70" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <span class="ls-brand-name">PRINCESS</span>
          <span class="ls-brand-sub">FINE DINING</span>
        </div>
        <div class="ls-progress-wrap" id="ls-progress">
          <div class="ls-bar-track">
            <div class="ls-bar-fill" id="ls-fill"></div>
            <div class="ls-bar-dot"  id="ls-dot"></div>
          </div>
          <span class="ls-label" id="ls-label">Preparing your experience</span>
        </div>`;

      const fill   = document.getElementById('ls-fill');
      const dot    = document.getElementById('ls-dot');
      const label  = document.getElementById('ls-label');
      const logoEl = document.getElementById('ls-logo');
      const progEl = document.getElementById('ls-progress');

      /* EXACT same GSAP calls as index.html Loader.run() */
      gsap.to(logoEl, { opacity: 1, y: 0, duration: 1,   ease: 'expo.out', delay: 0.2 });
      gsap.to(progEl, { opacity: 1,       duration: 0.7,                   delay: 0.7 });

      const total  = 2600;
      const step   = 40;
      const incr   = 100 / (total / step);
      let   pct    = 0;
      let   msgIdx = 0;

      const curLang = () => document.documentElement.getAttribute('data-lang') || 'en';

      function cycleMsgs() {
        msgIdx = (msgIdx + 1) % MSGS_EN.length;
        const msgs = curLang() === 'ar' ? MSGS_AR : MSGS_EN;
        gsap.to(label, {
          opacity: 0, y: -6, duration: 0.25,
          onComplete: () => {
            label.textContent = msgs[msgIdx];
            gsap.to(label, { opacity: 1, y: 0, duration: 0.25 });
          },
        });
      }

      const msgTimer = setInterval(cycleMsgs, 900);

      const ticker = setInterval(() => {
        pct = Math.min(pct + incr + Math.random() * incr * 0.4, 100);
        fill.style.width = pct + '%';
        dot.style.left   = pct + '%';

        if (pct >= 100) {
          clearInterval(ticker);
          clearInterval(msgTimer);
          /* EXACT same 350ms pause then fade-out as index.html */
          setTimeout(() => reveal(overlay, DOM), 350);
        }
      }, step);
    }

    /* EXACT same fade-out as index.html Loader.reveal() */
    function reveal(overlay, DOM) {
      gsap.to(overlay, {
        opacity: 0,
        duration: 0.7,
        ease: 'power2.inOut',
        onComplete: () => {
          overlay.style.display      = 'none';
          overlay.style.pointerEvents = 'none';
          overlay.innerHTML           = '';
          runEntrance(DOM);
        },
      });
    }

    return { run };
  })();

  /* ══════════════════════════════════════════════════════════════
     BOOT
     ══════════════════════════════════════════════════════════════ */
  function boot() {
    /* Require GSAP */
    if (typeof gsap === 'undefined') {
      console.error('[category-v2] GSAP not loaded');
      return;
    }

    /* Build DOM */
    const DOM = buildDOM();
    controller.DOM = DOM;

    /* Ensure page-trans overlay exists */
    if (!document.getElementById('page-trans')) {
      const pt = document.createElement('div');
      pt.id = 'page-trans';
      pt.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#080808;pointer-events:all;';
      document.body.prepend(pt);
    }

    /* Init engines */
    Media.init(DOM);
    Detail.init(DOM);
    List.build(DOM, i => controller.select(i, true));
    OrderSys.init(DOM.cdBtn);
    buildAIWidget();

    /* Select first item — no animation (initial state, sets theme/media) */
    controller.select(0, false);

    /* Wire lang, keyboard, back, menu */
    wireLang(DOM);
    wireKeyboard();
    wireBack(DOM.backBtn);
    wireMenuBtn(DOM.menuBtn);

    /* Run loading screen then reveal the page */
    CategoryLoader.run(DOM);

    /* Expose globally for ai-widget.js compatibility */
    window.__catController = controller;
  }

  /* Boot on DOMContentLoaded */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

})();

