/* ═══════════════════════════════════════════════════════════════
   audio.js — Princess AI Menu
   Mute/unmute + autoplay architecture
   ═══════════════════════════════════════════════════════════════ */

const AudioSystem = (() => {
  let muted = localStorage.getItem('princess-muted') === 'true';
  let audio;

  function setMuted(val) {
    muted = val;
    localStorage.setItem('princess-muted', val);
    if (audio) audio.muted = muted;

    const onIcon  = document.querySelector('.icon-sound-on');
    const offIcon = document.querySelector('.icon-sound-off');
    if (onIcon)  onIcon.style.display  = muted ? 'none'  : 'block';
    if (offIcon) offIcon.style.display = muted ? 'block' : 'none';
  }

  function toggle() { setMuted(!muted); }

  function tryPlay() {
    if (!audio) return;
    audio.play().catch(() => {
      // Autoplay blocked — play on first user interaction
      document.addEventListener('click', () => {
        if (!muted) audio.play().catch(() => {});
      }, { once: true });
    });
  }

  function init() {
    audio = document.getElementById('bg-audio');

    document.getElementById('audio-btn')?.addEventListener('click', toggle);

    if (audio) {
      audio.volume = 0.3;
      setMuted(muted);
      tryPlay();
    }
  }

  return { init, toggle, setMuted };
})();

document.addEventListener('DOMContentLoaded', () => AudioSystem.init());
