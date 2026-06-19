/**
 * category-data.js — Princess AI Menu
 *
 * Per-item media + theme overrides for all 15 categories.
 * Injected into window.ITEM_MEDIA and merged into CATEGORY_CONFIG
 * by category.js → mergeItemMedia().
 *
 * HOW TO ADD REAL IMAGES:
 *   image: "../assets/img/desserts/umm-ali.jpg"
 *
 * HOW TO UPGRADE TO VIDEO LATER (zero other changes needed):
 *   Remove the `image` key, add:
 *   video: "../assets/video/desserts-umm-ali.mp4"
 *
 * Per-item theme overrides are OPTIONAL. When absent, the
 * category-level theme is used.
 */



window.ITEM_MEDIA = {

  /* ── SOUPS ─────────────────────────────────────────────────── */
  soups: [
    { image: "https://i.postimg.cc/C1Cv9qW5/1.jpg", theme: { accent: "#D4853A", accentGlow: "rgba(212,133,58,0.30)", background: "linear-gradient(135deg,#0d0700 0%,#2a1000 100%)" } },
    { image: "https://i.postimg.cc/Y0bdCwrd/2.jpg", theme: { accent: "#C9742A", accentGlow: "rgba(201,116,42,0.28)", background: "linear-gradient(135deg,#0d0500 0%,#280e00 100%)" } },
    { image: "https://i.postimg.cc/mk8mgGLw/3.jpg", theme: { accent: "#C84040", accentGlow: "rgba(200,64,64,0.28)",  background: "linear-gradient(135deg,#0d0000 0%,#2a0808 100%)" } },
    { image: "https://i.postimg.cc/Pf4341WW/4.jpg", theme: { accent: "#9E8060", accentGlow: "rgba(158,128,96,0.28)", background: "linear-gradient(135deg,#0a0800 0%,#1e1400 100%)" } },
    { image: "https://i.postimg.cc/sxwTgRj4/5.jpg", theme: { accent: "#C88050", accentGlow: "rgba(200,128,80,0.28)", background: "linear-gradient(135deg,#0d0500 0%,#2a1000 100%)" } },
  ],

  /* ── SALADS ────────────────────────────────────────────────── */
  salads: [
    { image: "https://i.postimg.cc/VLk7H54v/11.jpg", theme: { accent: "#7AB84A", accentGlow: "rgba(122,184,74,0.28)", background: "linear-gradient(135deg,#040d02 0%,#102208 100%)" } },
    { image: "https://i.postimg.cc/7hWSRPYx/22.jpg", theme: { accent: "#5A9E4A", accentGlow: "rgba(90,158,74,0.28)",  background: "linear-gradient(135deg,#030a02 0%,#0c1a06 100%)" } },
    { image: "https://i.postimg.cc/5Ny3STNd/33.jpg", theme: { accent: "#80A858", accentGlow: "rgba(128,168,88,0.28)", background: "linear-gradient(135deg,#050a02 0%,#121e06 100%)" } },
    { image: "https://i.postimg.cc/yxQTzXnq/44.jpg", theme: { accent: "#A8C870", accentGlow: "rgba(168,200,112,0.26)",background: "linear-gradient(135deg,#070d03 0%,#162208 100%)" } },
    { image: "https://i.postimg.cc/zvBnpHN9/55.jpg", theme: { accent: "#6A9040", accentGlow: "rgba(106,144,64,0.28)", background: "linear-gradient(135deg,#040a02 0%,#0e1c05 100%)" } },
  ],

  /* ── ORIENTAL ───────────────────────────────────────────────── */
  oriental: [
    { image: "https://i.postimg.cc/SsGrgpM8/20.jpg", theme: { accent: "#C84A1A", accentGlow: "rgba(200,74,26,0.32)",  background: "linear-gradient(135deg,#0d0200 0%,#2a0a04 100%)" } },
    { image: "https://i.postimg.cc/ydTPLzZR/30.jpg", theme: { accent: "#B54020", accentGlow: "rgba(181,64,32,0.30)",  background: "linear-gradient(135deg,#0a0100 0%,#240800 100%)" } },
    { image: "https://i.postimg.cc/kG1ydFw5/40.jpg", theme: { accent: "#C8A450", accentGlow: "rgba(200,164,80,0.28)", background: "linear-gradient(135deg,#0a0800 0%,#1e1500 100%)" } },
    { image: "https://i.postimg.cc/TYBrqP4g/50.jpg", theme: { accent: "#D4904A", accentGlow: "rgba(212,144,74,0.30)", background: "linear-gradient(135deg,#0d0700 0%,#2a1200 100%)" } },
    { image: "https://i.postimg.cc/QxCbJwxT/60.jpg", theme: { accent: "#6A9840", accentGlow: "rgba(106,152,64,0.28)", background: "linear-gradient(135deg,#040a00 0%,#0e1e04 100%)" } },
    { image: "https://i.postimg.cc/SKkYDY7X/70.jpg", theme: { accent: "#C85A30", accentGlow: "rgba(200,90,48,0.30)",  background: "linear-gradient(135deg,#0d0400 0%,#2a0c04 100%)" } },
  ],

  /* ── CHICKEN ────────────────────────────────────────────────── */
  chicken: [
    { video: "../aa.mp4", image:"https://i.postimg.cc/W4G64PS6/66.jpg", theme: { accent: "#D4A232", accentGlow: "rgba(212,162,50,0.28)", background: "linear-gradient(135deg,#0d0900 0%,#2a1c00 100%)" } },
    { image: "https://i.postimg.cc/15VFtQ3K/99.jpg", theme: { accent: "#C88C28", accentGlow: "rgba(200,140,40,0.28)", background: "linear-gradient(135deg,#0a0700 0%,#1e1200 100%)" } },
    { image: "https://i.postimg.cc/ZRY3KvW6/88.jpg", theme: { accent: "#B87A20", accentGlow: "rgba(184,122,32,0.28)", background: "linear-gradient(135deg,#080600 0%,#1a1000 100%)" } },
    { image: "https://i.postimg.cc/WbdGkZXM/77.jpg", theme: { accent: "#D4B040", accentGlow: "rgba(212,176,64,0.26)", background: "linear-gradient(135deg,#0d0b00 0%,#281e00 100%)" } },
    { image: "https://i.postimg.cc/W4G64PS6/66.jpg", theme: { accent: "#C09438", accentGlow: "rgba(192,148,56,0.28)", background: "linear-gradient(135deg,#0a0800 0%,#1e1600 100%)" } },
  ],

  /* ── BEEF ───────────────────────────────────────────────────── */
  beef: [
    { image: "", theme: { accent: "#C04030", accentGlow: "rgba(192,64,48,0.32)",  background: "linear-gradient(135deg,#0a0000 0%,#200600 100%)" } },
    { image: "", theme: { accent: "#B83028", accentGlow: "rgba(184,48,40,0.30)",  background: "linear-gradient(135deg,#090000 0%,#1c0400 100%)" } },
    { image: "", theme: { accent: "#C84828", accentGlow: "rgba(200,72,40,0.30)",  background: "linear-gradient(135deg,#0a0100 0%,#220800 100%)" } },
    { image: "", theme: { accent: "#C05828", accentGlow: "rgba(192,88,40,0.30)",  background: "linear-gradient(135deg,#0a0200 0%,#200a00 100%)" } },
    { image: "", theme: { accent: "#A84030", accentGlow: "rgba(168,64,48,0.30)",  background: "linear-gradient(135deg,#080100 0%,#1a0600 100%)" } },
    { image: "", theme: { accent: "#B85040", accentGlow: "rgba(184,80,64,0.28)",  background: "linear-gradient(135deg,#090100 0%,#1c0800 100%)" } },
  ],

  /* ── SEAFOOD ────────────────────────────────────────────────── */
  seafood: [
    { video: "../11.mp4", theme: { accent: "#2A9EC0", accentGlow: "rgba(42,158,192,0.30)", background: "linear-gradient(135deg,#00080d 0%,#002030 100%)" } },
    { image: "../13.jpg", theme: { accent: "#1A8CAA", accentGlow: "rgba(26,140,170,0.30)", background: "linear-gradient(135deg,#000710 0%,#001c28 100%)" } },
    { image: "", theme: { accent: "#3AB0C8", accentGlow: "rgba(58,176,200,0.28)", background: "linear-gradient(135deg,#000a10 0%,#002434 100%)" } },
    { image: "", theme: { accent: "#2890C0", accentGlow: "rgba(40,144,192,0.28)", background: "linear-gradient(135deg,#00080d 0%,#001e30 100%)" } },
    { image: "", theme: { accent: "#1E7AA0", accentGlow: "rgba(30,122,160,0.28)", background: "linear-gradient(135deg,#000610 0%,#001828 100%)" } },
  ],

  /* ── SANDWICHES ─────────────────────────────────────────────── */
  sandwiches: [
    { image: "", theme: { accent: "#C09050", accentGlow: "rgba(192,144,80,0.28)", background: "linear-gradient(135deg,#0a0700 0%,#1e1200 100%)" } },
    { image: "", theme: { accent: "#B08040", accentGlow: "rgba(176,128,64,0.28)", background: "linear-gradient(135deg,#090600 0%,#1c1000 100%)" } },
    { image: "", theme: { accent: "#C8944A", accentGlow: "rgba(200,148,74,0.28)", background: "linear-gradient(135deg,#0a0700 0%,#201400 100%)" } },
    { image: "", theme: { accent: "#B07840", accentGlow: "rgba(176,120,64,0.28)", background: "linear-gradient(135deg,#090600 0%,#1a1000 100%)" } },
    { image: "", theme: { accent: "#C08850", accentGlow: "rgba(192,136,80,0.26)", background: "linear-gradient(135deg,#0a0700 0%,#1e1200 100%)" } },
  ],

  /* ── DESSERTS ───────────────────────────────────────────────── */
  desserts: [
    { image: "", theme: { accent: "#C8784A", accentGlow: "rgba(200,120,74,0.32)", background: "linear-gradient(135deg,#0a0400 0%,#2a0e00 100%)" } },
    { image: "", theme: { accent: "#4A2010", accentGlow: "rgba(74,32,16,0.80)",   background: "linear-gradient(135deg,#080200 0%,#1a0800 100%)" } },
    { image: "", theme: { accent: "#D4A050", accentGlow: "rgba(212,160,80,0.28)", background: "linear-gradient(135deg,#0d0900 0%,#281600 100%)" } },
    { image: "", theme: { accent: "#C8C080", accentGlow: "rgba(200,192,128,0.24)",background: "linear-gradient(135deg,#0c0c00 0%,#242000 100%)" } },
    { image: "", theme: { accent: "#90B060", accentGlow: "rgba(144,176,96,0.26)", background: "linear-gradient(135deg,#060a00 0%,#141e00 100%)" } },
    { image: "", theme: { accent: "#E0A070", accentGlow: "rgba(224,160,112,0.26)",background: "linear-gradient(135deg,#0d0900 0%,#2a1400 100%)" } },
  ],

  /* ── PIZZA ──────────────────────────────────────────────────── */
  pizza: [
    { image: "", theme: { accent: "#C0302A", accentGlow: "rgba(192,48,42,0.30)",  background: "linear-gradient(135deg,#0d0000 0%,#280600 100%)" } },
    { image: "", theme: { accent: "#C85028", accentGlow: "rgba(200,80,40,0.30)",  background: "linear-gradient(135deg,#0d0200 0%,#280a00 100%)" } },
    { image: "", theme: { accent: "#C8A840", accentGlow: "rgba(200,168,64,0.28)", background: "linear-gradient(135deg,#0c0900 0%,#241800 100%)" } },
    { image: "", theme: { accent: "#B83020", accentGlow: "rgba(184,48,32,0.30)",  background: "linear-gradient(135deg,#0a0000 0%,#220500 100%)" } },
    { image: "", theme: { accent: "#68A040", accentGlow: "rgba(104,160,64,0.28)", background: "linear-gradient(135deg,#040a00 0%,#102000 100%)" } },
  ],

  /* ── FETEER ─────────────────────────────────────────────────── */
  feteer: [
    { image: "", theme: { accent: "#C8A44A", accentGlow: "rgba(200,164,74,0.28)", background: "linear-gradient(135deg,#0a0800 0%,#1e1500 100%)" } },
    { image: "", theme: { accent: "#D4C080", accentGlow: "rgba(212,192,128,0.26)",background: "linear-gradient(135deg,#0d0c00 0%,#282000 100%)" } },
    { image: "", theme: { accent: "#C84828", accentGlow: "rgba(200,72,40,0.30)",  background: "linear-gradient(135deg,#0a0200 0%,#220800 100%)" } },
    { image: "", theme: { accent: "#E8D080", accentGlow: "rgba(232,208,128,0.24)",background: "linear-gradient(135deg,#0e0d00 0%,#2a2400 100%)" } },
    { image: "", theme: { accent: "#D0C070", accentGlow: "rgba(208,192,112,0.26)",background: "linear-gradient(135deg,#0c0b00 0%,#242000 100%)" } },
  ],

  /* ── FRESH JUICES ───────────────────────────────────────────── */
  "fresh-juices": [
    { image: "", theme: { accent: "#E88030", accentGlow: "rgba(232,128,48,0.30)", background: "linear-gradient(135deg,#0d0600 0%,#2a1200 100%)" } },
    { image: "", theme: { accent: "#F0A820", accentGlow: "rgba(240,168,32,0.30)", background: "linear-gradient(135deg,#0d0a00 0%,#2a1c00 100%)" } },
    { image: "", theme: { accent: "#F0C030", accentGlow: "rgba(240,192,48,0.28)", background: "linear-gradient(135deg,#0d0b00 0%,#2a2000 100%)" } },
    { image: "", theme: { accent: "#D03060", accentGlow: "rgba(208,48,96,0.28)",  background: "linear-gradient(135deg,#0a0005 0%,#200010 100%)" } },
    { image: "", theme: { accent: "#D0C870", accentGlow: "rgba(208,200,112,0.26)",background: "linear-gradient(135deg,#0c0c00 0%,#242400 100%)" } },
  ],

  /* ── SMOOTHIES ──────────────────────────────────────────────── */
  smoothies: [
    { image: "", theme: { accent: "#9858D0", accentGlow: "rgba(152,88,208,0.30)", background: "linear-gradient(135deg,#080014 0%,#180030 100%)" } },
    { image: "", theme: { accent: "#48A858", accentGlow: "rgba(72,168,88,0.28)",  background: "linear-gradient(135deg,#020c02 0%,#081a08 100%)" } },
    { image: "", theme: { accent: "#F0A820", accentGlow: "rgba(240,168,32,0.28)", background: "linear-gradient(135deg,#0d0a00 0%,#2a1c00 100%)" } },
    { image: "", theme: { accent: "#603010", accentGlow: "rgba(96,48,16,0.80)",   background: "linear-gradient(135deg,#080200 0%,#180800 100%)" } },
    { image: "", theme: { accent: "#C8A850", accentGlow: "rgba(200,168,80,0.28)", background: "linear-gradient(135deg,#0c0900 0%,#241800 100%)" } },
  ],

  /* ── MILKSHAKES ─────────────────────────────────────────────── */
  milkshakes: [
    { image: "", theme: { accent: "#4A2010", accentGlow: "rgba(74,32,16,0.80)",   background: "linear-gradient(135deg,#080200 0%,#1a0800 100%)" } },
    { image: "", theme: { accent: "#E05080", accentGlow: "rgba(224,80,128,0.30)", background: "linear-gradient(135deg,#0d0008 0%,#28001a 100%)" } },
    { image: "", theme: { accent: "#E8D898", accentGlow: "rgba(232,216,152,0.24)",background: "linear-gradient(135deg,#0e0e00 0%,#2a2a00 100%)" } },
    { image: "", theme: { accent: "#C89050", accentGlow: "rgba(200,144,80,0.28)", background: "linear-gradient(135deg,#0c0800 0%,#201400 100%)" } },
    { image: "", theme: { accent: "#303030", accentGlow: "rgba(48,48,48,0.60)",   background: "linear-gradient(135deg,#050505 0%,#0e0e0e 100%)" } },
  ],

  /* ── ICED DRINKS ────────────────────────────────────────────── */
  "iced-drinks": [
    { image: "", theme: { accent: "#3898D8", accentGlow: "rgba(56,152,216,0.30)", background: "linear-gradient(135deg,#00060e 0%,#001830 100%)" } },
    { image: "", theme: { accent: "#28A868", accentGlow: "rgba(40,168,104,0.28)", background: "linear-gradient(135deg,#000c05 0%,#002018 100%)" } },
    { image: "", theme: { accent: "#88C858", accentGlow: "rgba(136,200,88,0.28)", background: "linear-gradient(135deg,#050d00 0%,#102400 100%)" } },
    { image: "", theme: { accent: "#C83050", accentGlow: "rgba(200,48,80,0.30)",  background: "linear-gradient(135deg,#0a0005 0%,#200010 100%)" } },
    { image: "", theme: { accent: "#F0A020", accentGlow: "rgba(240,160,32,0.28)", background: "linear-gradient(135deg,#0c0a00 0%,#281c00 100%)" } },
  ],

  /* ── HOT DRINKS ─────────────────────────────────────────────── */
  "hot-drinks": [
    { image: "", theme: { accent: "#A06028", accentGlow: "rgba(160,96,40,0.30)",  background: "linear-gradient(135deg,#080500 0%,#1a0e00 100%)" } },
    { image: "", theme: { accent: "#B07030", accentGlow: "rgba(176,112,48,0.28)", background: "linear-gradient(135deg,#0a0700 0%,#1e1200 100%)" } },
    { image: "", theme: { accent: "#C89050", accentGlow: "rgba(200,144,80,0.28)", background: "linear-gradient(135deg,#0c0900 0%,#201400 100%)" } },
    { image: "", theme: { accent: "#D4B060", accentGlow: "rgba(212,176,96,0.26)", background: "linear-gradient(135deg,#0d0c00 0%,#241e00 100%)" } },
    { image: "", theme: { accent: "#88A840", accentGlow: "rgba(136,168,64,0.28)", background: "linear-gradient(135deg,#060a00 0%,#141e00 100%)" } },
    { image: "", theme: { accent: "#4A2010", accentGlow: "rgba(74,32,16,0.80)",   background: "linear-gradient(135deg,#060100 0%,#120600 100%)" } },
  ],

};
