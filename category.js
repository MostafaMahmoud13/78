/**
 * category.js — Princess AI Menu
 * Shared logic for all category pages.
 *
 * ENHANCEMENTS (non-breaking):
 *  - Per-item background image with cinematic cross-fade (600–900ms)
 *  - Per-item theme accent + background colour, smoothly transitioned
 *  - image:"" → beautiful animated gradient placeholder
 *  - Media area ready for future video swap (image → video, zero rewrite)
 *  - All existing food-list, detail-panel, order, keyboard, back logic untouched
 */

const CategoryPage = (() => {

  /* ── state ────────────────────────────────────────────────────── */
  let currentIndex    = 0;
  let isTransitioning = false;

  /* ── media layer refs (built once) ───────────────────────────── */
  let layerA   = null;   // visible layer
  let layerB   = null;   // incoming layer
  let glowEl   = null;   // ambient colour orb
  let placeholderEl = null; // fallback when no image

  /* ════════════════════════════════════════════════════════════════
     MEDIA LAYER  —  dual cross-fade + placeholder
     ════════════════════════════════════════════════════════════════ */
  function buildMediaLayer() {
    const wrap = document.getElementById('cat-video-wrap');
    if (!wrap) return;

    /* Layer A — starts visible */
    layerA = document.createElement('div');
    layerA.className = 'cm-bg-layer';
    layerA.style.opacity = '1';

    /* Layer B — fades in over A */
    layerB = document.createElement('div');
    layerB.className = 'cm-bg-layer';
    layerB.style.opacity = '0';

    /* Animated gradient placeholder — shown when item.image is empty */
    placeholderEl = document.createElement('div');
    placeholderEl.className = 'cm-placeholder';

    /* Theme glow orb */
    glowEl = document.createElement('div');
    glowEl.className = 'cm-glow';

    /* Cinematic scrim (gradient over everything) */
    const scrim = document.createElement('div');
    scrim.className = 'cm-scrim';

    /* Insertion order — deepest first */
    wrap.prepend(scrim);
    wrap.prepend(glowEl);
    wrap.prepend(placeholderEl);
    wrap.prepend(layerB);
    wrap.prepend(layerA);
  }

  /* ── resolve media source for item ─────────────────────────────
     Priority:  item.video  →  item.image  →  "" (placeholder)
     This is the future-proof hook: swap image for video later by
     adding item.video without touching any other code.
  ──────────────────────────────────────────────────────────────── */
  function resolveMedia(item) {
    if (item.video) return { type: 'video', src: item.video };
    if (item.image) return { type: 'image', src: item.image };
    return { type: 'placeholder', src: '' };
  }
  
  /* ── apply media to a layer element ────────────────────────────*/
  function applyMediaToLayer(layerEl, media, item) {
  
    /* Clear previous */
    layerEl.style.backgroundImage = '';
    layerEl.style.background = '';
  
    /* Remove previous video */
    const prev = layerEl.querySelector('video');
    if (prev) prev.remove();
  
    if (media.type === 'image') {
  
      layerEl.style.backgroundImage = `url('${media.src}')`;
      layerEl.style.backgroundSize = 'cover';
      layerEl.style.backgroundPosition = 'center';
  
    } else if (media.type === 'video') {
  
      const vid = document.createElement('video');
  
      vid.src = media.src;
      vid.autoplay = true;
      vid.muted = true;
      vid.loop = false;
      vid.playsInline = true;
  
      vid.style.cssText =
        'position:absolute;inset:0;width:100%;height:100%;object-fit:cover';
  
      layerEl.appendChild(vid);
  
      vid.play().catch(() => {});
  
      /* لما الفيديو يخلص */
      vid.addEventListener('ended', () => {
        console.log('VIDEO ENDED');
        if (item.image) {
  
          gsap.to(vid, {
            opacity: 0,
            duration: 0.8,
            ease: 'power2.inOut',
  
            onComplete: () => {
  
              layerEl.style.backgroundImage = `url('${item.image}')`;
              layerEl.style.backgroundSize = 'cover';
              layerEl.style.backgroundPosition = 'center';
  
              vid.remove();
  
            }
          });
  
        }
  
      }, { once: true });
  
    } else {
  
      /* Placeholder */
      const bg =
        item?.theme?.background ||
        window.CATEGORY_CONFIG?.theme?.gradient ||
        'linear-gradient(135deg,#0a0a0a,#1a1208)';
  
      layerEl.style.background = bg;
  
    }
  }

  

  /* ── cross-fade transition ──────────────────────────────────── */
  function transitionMedia(item, animate) {
    if (!layerA || !layerB) return;

    const media = resolveMedia(item);

    /* Show or hide the placeholder glow */
    if (placeholderEl) {
      placeholderEl.style.opacity = media.type === 'placeholder' ? '1' : '0';
      if (media.type === 'placeholder') {
        const bg = item?.theme?.background
          || window.CATEGORY_CONFIG?.theme?.gradient
          || 'linear-gradient(135deg,#0a0a0a,#1a1208)';
        placeholderEl.style.background = bg;
      }
    }

    /* Paint incoming frame onto layerB */
    applyMediaToLayer(layerB, media, item);

    if (!animate) {
      /* Instant swap on first load */
      layerA.style.transition = 'none';
      layerB.style.transition = 'none';
      layerA.style.opacity    = '0';
      layerB.style.opacity    = '1';
      commitSwap();
      return;
    }

    /* Cinematic cross-fade */
    if (typeof gsap !== 'undefined') {
      gsap.killTweensOf([layerA, layerB]);
      gsap.to(layerB, { opacity: 1, duration: 0.85, ease: 'power2.inOut' });
      gsap.to(layerA, { opacity: 0, duration: 0.85, ease: 'power2.inOut',
        onComplete: commitSwap });
    } else {
      layerB.style.transition = 'opacity 0.85s ease';
      layerA.style.transition = 'opacity 0.85s ease';
      layerB.style.opacity    = '1';
      layerA.style.opacity    = '0';
      setTimeout(commitSwap, 880);
    }
  }

  /* After cross-fade completes, B becomes the new A ── */
  function commitSwap() {
    /* Copy B's state into A */
    layerA.style.transition      = 'none';
    layerA.style.backgroundImage = layerB.style.backgroundImage;
    layerA.style.background      = layerB.style.background;
    layerA.style.backgroundSize  = layerB.style.backgroundSize;
    layerA.style.backgroundPosition = layerB.style.backgroundPosition;
    layerA.style.opacity         = '1';

    /* Move child video if present */
    const vid = layerB.querySelector('video');
    if (vid) {
      layerA.appendChild(vid);
      const old = layerA.querySelectorAll('video');
      if (old.length > 1) old[0].remove();
    }

    /* Reset B */
    layerB.style.transition      = 'none';
    layerB.style.backgroundImage = '';
    layerB.style.background      = 'transparent';
    layerB.style.opacity         = '0';
    layerB.querySelectorAll('video').forEach(v => v.remove());
  }

  /* ── glow colour transition ─────────────────────────────────── */
  function transitionGlow(item, animate) {
    if (!glowEl) return;

    const accent = item?.theme?.accent
      || window.CATEGORY_CONFIG?.theme?.accent
      || '#C9A84C';

    const rgba = hexToRgba(accent, 0.35);
    const next = `radial-gradient(circle at 55% 55%, ${rgba} 0%, transparent 70%)`;

    if (!animate || typeof gsap === 'undefined') {
      glowEl.style.background = next;
      return;
    }

    gsap.to(glowEl, {
      opacity: 0.6,
      duration: 0.3,
      ease: 'power1.in',
      onComplete: () => {
        glowEl.style.background = next;
        gsap.to(glowEl, { opacity: 1, duration: 0.5, ease: 'power1.out' });
      }
    });
  }

  /* ── CSS variable accent transition ─────────────────────────── */
  function transitionAccent(item, animate) {
    const accent     = item?.theme?.accent     || window.CATEGORY_CONFIG?.theme?.accent     || '#C9A84C';
    const accentGlow = item?.theme?.accentGlow || window.CATEGORY_CONFIG?.theme?.accentGlow || 'rgba(201,168,76,0.25)';
    const root       = document.documentElement;

    if (!animate || typeof gsap === 'undefined') {
      root.style.setProperty('--theme-accent',      accent);
      root.style.setProperty('--theme-accent-glow', accentGlow);
      return;
    }

    /* Tween a proxy value so the CSS var updates each frame */
    gsap.to({}, {
      duration: 0.75,
      ease: 'power2.inOut',
      onStart: () => {
        root.style.setProperty('--theme-accent',      accent);
        root.style.setProperty('--theme-accent-glow', accentGlow);
      }
    });
  }

  /* ── utility: hex → rgba ────────────────────────────────────── */
  function hexToRgba(hex, alpha) {
    const h = hex.replace('#', '');
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  }

  /* ════════════════════════════════════════════════════════════════
     APPLY CATEGORY THEME  — unchanged contract
     ════════════════════════════════════════════════════════════════ */
  function applyTheme(theme) {
    const root = document.documentElement;
    root.style.setProperty('--theme-accent',      theme.accent      || '#C9A84C');
    root.style.setProperty('--theme-accent-glow', theme.accentGlow  || 'rgba(201,168,76,0.25)');
    root.style.setProperty('--theme-gradient',    theme.gradient    || 'linear-gradient(135deg,#090909,#1a1208)');
    const visual = document.querySelector('.cat-placeholder-visual');
    if (visual) visual.style.background = theme.gradient;
  }

  /* ════════════════════════════════════════════════════════════════
     SELECT ITEM  — enhanced, same external contract
     ════════════════════════════════════════════════════════════════ */
  function selectItem(index, animate = true) {
    if (isTransitioning && animate) return;
    const config = window.CATEGORY_CONFIG;
    if (!config || !config.items[index]) return;

    isTransitioning = true;
    const item      = config.items[index];
    currentIndex    = index;

    /* 1. Food list highlight */
    document.querySelectorAll('.food-list-item').forEach((el, i) =>
      el.classList.toggle('active', i === index)
    );

    /* 2. Detail panel micro-fade — GSAP-controlled to avoid CSS transition conflicts */
    const detailPanel = document.querySelector('.food-detail-panel');

    if (detailPanel && animate && typeof gsap !== 'undefined') {
      // Kill any in-progress tween on this element before starting a new one
      gsap.killTweensOf(detailPanel);
      gsap.to(detailPanel, { opacity: 0, y: 8, duration: 0.22, ease: 'power2.in' });
    }

    /* 3. Background image + glow + accent ── NEW ── */
    transitionMedia(item, animate);
    transitionGlow(item, animate);
    transitionAccent(item, animate);

    /* 4. Legacy video layer (untouched) */
    switchVideo(index, item);

    /* 5. Update text then fade panel back in */
    setTimeout(() => {
      updateDetail(item);

      if (detailPanel) {
        // Remove legacy class in case it was ever set
        detailPanel.classList.remove('transitioning');

        if (animate && typeof gsap !== 'undefined') {
          gsap.killTweensOf(detailPanel);
          gsap.to(detailPanel, {
            opacity: 1, y: 0, duration: 0.45, ease: 'power2.out',
            clearProps: 'transform'   // clear inline transform after fade-in so CSS takes over
          });
        } else {
          // No animation path — ensure element is always visible
          gsap && gsap.killTweensOf(detailPanel);
          detailPanel.style.opacity   = '1';
          detailPanel.style.transform = '';
        }
      }

      isTransitioning = false;
    }, animate ? 240 : 0);

    /* 6. Re-apply language labels */
    if (typeof Lang !== 'undefined') {
      setTimeout(() => Lang.apply(Lang.getCurrent()), 380);
    }
  }

  /* ════════════════════════════════════════════════════════════════
     SWITCH VIDEO  — original, untouched
     ════════════════════════════════════════════════════════════════ */
  function switchVideo(newIdx, item) {
    document.querySelectorAll('.cat-video').forEach((v, i) => {
      if (i === newIdx) {
        v.classList.add('active');
        if (item.videoSrc) { v.src = item.videoSrc; v.load(); v.play().catch(() => {}); }
      } else {
        v.classList.remove('active');
        v.pause();
      }
    });
    const placeholder = document.querySelector('.cat-placeholder-visual');
    if (placeholder && item.themeOverride) applyTheme(item.themeOverride);
  }

  /* ════════════════════════════════════════════════════════════════
     UPDATE DETAIL TEXT  — original, untouched
     ════════════════════════════════════════════════════════════════ */
  function updateDetail(item) {
    const l = typeof Lang !== 'undefined' ? Lang.getCurrent() : 'en';

    const nameEl = document.querySelector('.food-detail-name');
    if (nameEl) {
      nameEl.setAttribute('data-en', item.en);
      nameEl.setAttribute('data-ar', item.ar || item.en);
      nameEl.textContent = l === 'ar' ? (item.ar || item.en) : item.en;
    }

    const descEl = document.querySelector('.food-detail-desc');
    if (descEl) {
      descEl.setAttribute('data-en', item.descEn || '');
      descEl.setAttribute('data-ar', item.descAr || item.descEn || '');
      descEl.textContent = l === 'ar' ? (item.descAr || item.descEn || '') : (item.descEn || '');
    }

    const addBtn = document.querySelector('.btn-add-order');
    if (addBtn) {
      addBtn.setAttribute('data-item-name', item.en);
      addBtn.setAttribute('data-item-ar',   item.ar || item.en);
    }
  }

  /* ════════════════════════════════════════════════════════════════
     BUILD FOOD LIST  — original, untouched
     ════════════════════════════════════════════════════════════════ */
  function buildFoodList() {
    const config = window.CATEGORY_CONFIG;
    if (!config) return;
    const list = document.getElementById('food-list');
    if (!list) return;

    config.items.forEach((item, i) => {
      const li = document.createElement('li');
      li.className = 'food-list-item' + (i === 0 ? ' active' : '');
      li.dataset.index = i;
      li.innerHTML = `<span class="food-item-name" data-en="${item.en}" data-ar="${item.ar || item.en}">${item.en}</span>`;
      li.addEventListener('click', () => selectItem(i));
      list.appendChild(li);
    });
  }

  /* ════════════════════════════════════════════════════════════════
     BUILD VIDEOS  — original, untouched
     ════════════════════════════════════════════════════════════════ */
  function buildVideos() {
    const config = window.CATEGORY_CONFIG;
    if (!config) return;
    const wrap = document.getElementById('cat-video-wrap');
    if (!wrap) return;

    config.items.forEach((item, i) => {
      const video = document.createElement('video');
      video.className   = 'cat-video' + (i === 0 ? ' active' : '');
      video.autoplay    = i === 0;
      video.muted       = true;
      video.loop        = true;
      video.playsInline = true;
      if (item.videoSrc) {
        const src = document.createElement('source');
        src.src = item.videoSrc; src.type = 'video/mp4';
        video.appendChild(src);
      }
      video.addEventListener('error', () => { video.style.display = 'none'; });
      wrap.appendChild(video);
    });
  }

  /* ════════════════════════════════════════════════════════════════
     ADD TO ORDER  — original, untouched
     ════════════════════════════════════════════════════════════════ */
  function setupAddToOrder() {
    const config = window.CATEGORY_CONFIG;
    document.querySelector('.btn-add-order')?.addEventListener('click', () => {
      if (typeof Order === 'undefined') return;
      const item = config?.items[currentIndex];
      if (!item) return;
      const l    = typeof Lang !== 'undefined' ? Lang.getCurrent() : 'en';
      const name = l === 'ar' ? (item.ar || item.en) : item.en;
      Order.addItem(name, config?.categoryName || '');

      const btn = document.querySelector('.btn-add-order');
      if (btn) {
        btn.style.background = 'var(--color-gold, #C9A84C)';
        btn.style.color      = '#0a0800';
        setTimeout(() => { btn.style.background = ''; btn.style.color = ''; }, 600);
      }
    });
  }

  /* ════════════════════════════════════════════════════════════════
     KEYBOARD NAVIGATION  — original, untouched
     ════════════════════════════════════════════════════════════════ */
  function setupKeyboard() {
    document.addEventListener('keydown', e => {
      const config = window.CATEGORY_CONFIG;
      if (!config) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight')
        selectItem(Math.min(currentIndex + 1, config.items.length - 1));
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft')
        selectItem(Math.max(currentIndex - 1, 0));
    });
  }

  /* ════════════════════════════════════════════════════════════════
     BACK BUTTON  — original, untouched
     ════════════════════════════════════════════════════════════════ */
  function setupBack() {
    document.querySelector('.back-btn')?.addEventListener('click', e => {
      e.preventDefault();
      const overlay = document.createElement('div');
      overlay.className = 'page-transition-overlay entering';
      document.body.appendChild(overlay);
      setTimeout(() => { window.location.href = '../index.html'; }, 380);
    });
  }

  /* ════════════════════════════════════════════════════════════════
     MERGE ITEM IMAGES + THEMES
     Merges data from window.ITEM_MEDIA (injected by category-data.js)
     into existing CATEGORY_CONFIG items, non-destructively.
     If ITEM_MEDIA is absent everything still works — items just
     show the placeholder gradient.
     ════════════════════════════════════════════════════════════════ */
  function mergeItemMedia() {
    const config = window.CATEGORY_CONFIG;
    if (!config) return;
    const media = window.ITEM_MEDIA;         // optional — from category-data.js
    if (!media || !media[config.id]) return;

    const overrides = media[config.id];
    config.items.forEach((item, i) => {
      const ov = overrides[i];
      if (!ov) return;
      if (ov.image  !== undefined) item.image  = ov.image;
      if (ov.video  !== undefined) item.video  = ov.video;
      if (ov.theme  !== undefined) item.theme  = ov.theme;
    });
  }

  /* ════════════════════════════════════════════════════════════════
     INIT
     ════════════════════════════════════════════════════════════════ */
  function init() {
    const config = window.CATEGORY_CONFIG;
    if (!config) { console.warn('[CategoryPage] No CATEGORY_CONFIG found'); return; }

    /* Merge image/theme data if category-data.js is loaded */
    mergeItemMedia();

    /* Apply category-level theme */
    applyTheme(config.theme);

    /* Build media layers FIRST (they sit under everything else) */
    buildMediaLayer();

    /* Then build list, videos, controls */
    buildFoodList();
    buildVideos();
    setupAddToOrder();
    setupKeyboard();
    setupBack();

    /* Select first item instantly — no animation */
    selectItem(0, false);

    /* GSAP entrance — fixed: use set+to instead of from() to prevent CSS
       transition from fighting the inline-style changes gsap.from() makes at t=0 */
    if (typeof gsap !== 'undefined') {
      gsap.from('.food-list-item', { opacity:0, x:-20, stagger:.06, duration:.7, ease:'power3.out', delay:.3 });
      gsap.from('.food-list-eyebrow', { opacity:0, y:10, duration:.6, ease:'power2.out', delay:.2 });

      // food-detail-panel: explicitly set starting state, THEN tween to visible.
      // This avoids gsap.from()'s behaviour of applying inline opacity:0 at t=0,
      // which triggers the panel's CSS `transition: opacity 0.35s` and creates a
      // race condition that leaves the panel invisible until GSAP's delay expires.
      const detailPanelEl = document.querySelector('.food-detail-panel');
      if (detailPanelEl) {
        // Temporarily disable CSS transition so our gsap.set doesn't trigger it
        detailPanelEl.style.transition = 'none';
        gsap.set(detailPanelEl, { opacity: 0, y: 20 });
        // Re-enable CSS transition on next frame (after set has been applied)
        requestAnimationFrame(() => {
          detailPanelEl.style.transition = '';
        });
        gsap.to(detailPanelEl, {
          opacity: 1, y: 0,
          duration: 0.8, ease: 'power3.out', delay: 0.5,
          clearProps: 'transform'  // after entrance, remove inline transform so CSS transitions work
        });
      }
    }

    if (typeof Lang !== 'undefined') Lang.apply(Lang.getCurrent());
  }

  return { init, selectItem };

})();

document.addEventListener('DOMContentLoaded', () => CategoryPage.init());
