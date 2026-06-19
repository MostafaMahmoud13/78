# 👑 Princess AI Menu — Cinematic Restaurant Experience

## Project Structure

```
princess-ai-menu/
├── index.html                  ← Main homepage (loading + hero + menu overlay)
├── css/
│   ├── main.css                ← Design system, variables, header, utilities
│   ├── loading.css             ← Loading screen animations
│   ├── hero.css                ← Hero section, menu FAB
│   ├── menu-overlay.css        ← Full-screen categories overlay
│   ├── order.css               ← Order FAB, drawer, summary screen
│   ├── ai-widget.css           ← AI assistant widget
│   └── category.css            ← Shared category page styles
├── js/
│   ├── lang.js                 ← EN/AR language switcher + RTL
│   ├── order.js                ← Order system (add, qty, drawer, summary)
│   ├── menu-overlay.js         ← Categories data + overlay logic
│   ├── ai-widget.js            ← AI widget + future integration placeholder
│   ├── audio.js                ← Audio mute/unmute + autoplay
│   ├── loading.js              ← Loading screen + hero reveal + GSAP
│   └── category.js             ← Category page logic (video switch, themes, food list)
├── pages/
│   ├── soups.html
│   ├── salads.html
│   ├── oriental.html
│   ├── chicken.html
│   ├── beef.html
│   ├── seafood.html
│   ├── sandwiches.html
│   ├── desserts.html
│   ├── pizza.html
│   ├── feteer.html
│   ├── fresh-juices.html
│   ├── smoothies.html
│   ├── milkshakes.html
│   ├── iced-drinks.html
│   └── hot-drinks.html
└── assets/
    ├── video/                  ← Place your video files here
    │   ├── mixed-grill.mp4     ← Hero video
    │   ├── soups-*.mp4         ← Per-item videos
    │   └── ...
    └── audio/
        └── ambient.mp3         ← Background ambient audio
```

---

## Adding Videos

Each category page expects video files at:
```
assets/video/{category-id}-{item-name-kebab}.mp4
```

Example for Desserts → Umm Ali:
```
assets/video/desserts-umm-ali.mp4
```

For the hero (index.html):
```
assets/video/mixed-grill.mp4
```

Videos auto-play muted and loop. If a file is missing, the animated placeholder is shown automatically.

---

## Adding Audio

Place your ambient background track at:
```
assets/audio/ambient.mp3
```

---

## Languages

The app supports **English** and **Arabic** (RTL). Every UI element uses `data-en` / `data-ar` attributes. The `Lang.apply()` function handles all switching and RTL layout toggling automatically.

---

## AI Integration (Future)

In `js/ai-widget.js`, look for the `// FUTURE AI INTEGRATION PLACEHOLDER` comment. Replace `nextMessage()` with your actual API calls. The architecture supports:
- Custom AI endpoint
- Streaming responses
- Per-category context
- Conversation history

---

## Order System

Orders persist across page navigation via `localStorage`. The `Order.addItem(name, category)` function is called from every category page when the user taps "Add to Order".

---

## Themes

Each category page injects `window.CATEGORY_CONFIG` with a `theme` object:
```js
theme: {
  accent:     '#C8784A',        // Primary accent color
  accentGlow: 'rgba(...)',      // Glow/shadow color
  gradient:   'linear-gradient(...)'  // Background gradient
}
```

The `category.js` `applyTheme()` function sets CSS variables on `:root` which cascade to all themed elements.

---

## Tech Stack

- **HTML5** — Semantic, accessible markup
- **CSS3** — Variables, animations, glassmorphism, RTL support
- **Vanilla JS** — No framework dependencies (except optional GSAP)
- **GSAP 3** — Loaded from CDN for premium animations
- **Fonts** — Cormorant Garamond (display) + Montserrat (body)

---

*Princess AI Menu — Built for cinematic immersion.*
