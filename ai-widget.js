/**
 * ai-widget.js — Princess AI Menu
 * Speaks messages via SpeechSynthesisUtterance (ar-EG)
 * Works on index.html and all category pages
 */

const AIWidget = (() => {

  // ── Messages pool ─────────────────────────────────────────────
  const MESSAGES = [
    'أهلاً بيكم في برنسيس. أنا Princess AI وهساعدكم تختاروا أفضل الأطباق والمشروبات.',
    'جربوا المشاوي المشكلة، طبقنا الأشهر على الإطلاق!',
    'عندنا حلويات خيالية النهارده، خصوصًا الكنافة بالقشطة.',
    'لو بتحبوا المأكولات البحرية، السيباس المشوي ده شيء تاني!',
    'محتاجين مساعدة في الاختيار؟ اضغطوا عليّ وأنا هنا.',
    'العصائر الطازجة عندنا بتتعمل على طول، جربوا عصير المانجو.',
    'بيتزا الأربعة أجبان دي مش هتقدروا تقاوموها!',
  ];

  // ── State ─────────────────────────────────────────────────────
  let msgIndex   = 0;
  let hideTimer  = null;
  let hasGreeted = false;

  // ── Element references (resolved lazily — safe on any page) ───
  const getEl = id => document.getElementById(id);

  // ── Speech synthesis ──────────────────────────────────────────
  const synth = window.speechSynthesis || null;

  function speak(text) {
    if (!synth) return;
    synth.cancel();                          // stop any current speech

    const utter        = new SpeechSynthesisUtterance(text);
    utter.lang         = 'ar-EG';
    utter.rate         = 0.92;
    utter.pitch        = 1.05;
    utter.volume       = 1;

    // Pick the best available Arabic voice if possible
    const voices = synth.getVoices();
    const arVoice = voices.find(v =>
      v.lang === 'ar-EG' ||
      v.lang === 'ar-SA' ||
      v.lang.startsWith('ar')
    );
    if (arVoice) utter.voice = arVoice;

    synth.speak(utter);
  }

  function cancelSpeech() {
    if (synth) synth.cancel();
  }

  // ── Bubble visibility ─────────────────────────────────────────
  function showBubble(text) {
    const bubble  = getEl('ai-bubble');
    const textEl  = getEl('aib-text');
    if (!bubble || !textEl) return;

    textEl.textContent  = text;
    textEl.style.direction   = 'rtl';
    textEl.style.textAlign   = 'right';

    bubble.style.display = 'block';
    bubble.style.opacity = '0';
    bubble.style.transform = 'scale(0.75) translateY(10px)';

    // Animate in — use GSAP if loaded, fall back to CSS transition
    if (window.gsap) {
      gsap.to(bubble, {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.48,
        ease: 'back.out(1.6)',
        transformOrigin: 'bottom right',
      });
    } else {
      bubble.style.transition = 'opacity 0.35s ease, transform 0.35s cubic-bezier(0.34,1.56,0.64,1)';
      requestAnimationFrame(() => {
        bubble.style.opacity   = '1';
        bubble.style.transform = 'scale(1) translateY(0)';
      });
    }

    // Speak at the same time the bubble appears
    speak(text);

    // Auto-hide after 9 seconds
    clearTimeout(hideTimer);
    hideTimer = setTimeout(hideBubble, 9000);
  }

  function hideBubble() {
    const bubble = getEl('ai-bubble');
    if (!bubble) return;
    clearTimeout(hideTimer);
    cancelSpeech();

    if (window.gsap) {
      gsap.to(bubble, {
        opacity: 0,
        scale: 0.82,
        y: 8,
        duration: 0.28,
        ease: 'power2.in',
        transformOrigin: 'bottom right',
        onComplete: () => { bubble.style.display = 'none'; },
      });
    } else {
      bubble.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      bubble.style.opacity    = '0';
      bubble.style.transform  = 'scale(0.85) translateY(8px)';
      setTimeout(() => { bubble.style.display = 'none'; }, 260);
    }
  }

  // ── Public: show greeting (called from loading.js or page init) ─
  function greet() {
    if (hasGreeted) return;
    hasGreeted = true;
    showBubble(MESSAGES[0]);
    msgIndex = 0;
  }

  // ── Public: show next message ──────────────────────────────────
  function nextMessage() {
    msgIndex = (msgIndex + 1) % MESSAGES.length;
    showBubble(MESSAGES[msgIndex]);
  }

  // ── Wire up buttons (safe — skipped if element absent) ────────
  function bindEvents() {
    const orbBtn  = getEl('ai-btn');
    const closeEl = getEl('aib-close');
    const bubble  = getEl('ai-bubble');

    if (orbBtn) {
      orbBtn.addEventListener('click', () => {
        const b = getEl('ai-bubble');
        const visible = b && b.style.display !== 'none' && b.style.display !== '';
        if (visible) {
          hideBubble();
        } else {
          nextMessage();
        }
      });
    }

    if (closeEl) {
      closeEl.addEventListener('click', hideBubble);
    }

    // Voices may not be loaded yet on some browsers — retry on voiceschanged
    if (synth && synth.onvoiceschanged !== undefined) {
      synth.addEventListener('voiceschanged', () => { /* voices now available */ });
    }
  }

  // ── Init ──────────────────────────────────────────────────────
  function init() {
    bindEvents();

    // Auto-greet after 4 seconds
    setTimeout(() => {
      // Only greet if the bubble element exists on this page
      if (getEl('ai-bubble')) greet();
    }, 4000);
  }

  // Boot on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // ── Public API ────────────────────────────────────────────────
  return {
    greet,
    nextMessage,
    showBubble,
    hideBubble,
  };

})();
