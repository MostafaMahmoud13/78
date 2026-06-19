/* ═══════════════════════════════════════════════════════════════
   order.js — Princess AI Menu
   Persistent order system, drawer, summary screen
   ═══════════════════════════════════════════════════════════════ */

const Order = (() => {
  // State
  let items = JSON.parse(localStorage.getItem('princess-order') || '[]');
  // items: [{ id, name, category, qty }]

  // ── PERSIST ──
  function save() {
    localStorage.setItem('princess-order', JSON.stringify(items));
  }

  // ── ADD ITEM ──
  function addItem(name, category = '') {
    const existing = items.find(i => i.name === name && i.category === category);
    if (existing) {
      existing.qty++;
    } else {
      items.push({ id: Date.now().toString(), name, category, qty: 1 });
    }
    save();
    updateUI();
    showAddFeedback();
  }

  // ── CHANGE QTY ──
  function changeQty(id, delta) {
    const item = items.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      items = items.filter(i => i.id !== id);
    }
    save();
    updateUI();
    renderDrawer();
  }

  // ── REMOVE ──
  function removeItem(id) {
    items = items.filter(i => i.id !== id);
    save();
    updateUI();
    renderDrawer();
  }

  // ── TOTAL COUNT ──
  function totalCount() {
    return items.reduce((sum, i) => sum + i.qty, 0);
  }

  // ── UPDATE UI ──
  function updateUI() {
    const count = totalCount();
    const countEl = document.getElementById('order-count');
    const fabEl = document.getElementById('order-fab');
    const summaryEl = document.getElementById('order-summary');
    const emptyEl = document.getElementById('order-empty');

    if (countEl) {
      countEl.textContent = count;
      countEl.style.animation = 'none';
      void countEl.offsetWidth;
      countEl.style.animation = 'countPop 0.3s cubic-bezier(0.34,1.56,0.64,1)';
    }

    if (fabEl) {
      fabEl.style.display = count > 0 ? 'flex' : 'none';
    }

    if (summaryEl) summaryEl.style.display = count > 0 ? 'block' : 'none';
    if (emptyEl) emptyEl.style.display = count === 0 ? 'flex' : 'none';

    const totalCountEl = document.getElementById('order-total-count');
    if (totalCountEl) totalCountEl.textContent = count;
  }

  // ── RENDER DRAWER ──
  function renderDrawer() {
    const list = document.getElementById('order-items-list');
    if (!list) return;

    // Clear dynamic rows
    list.querySelectorAll('.order-item-row').forEach(el => el.remove());

    items.forEach(item => {
      const row = document.createElement('div');
      row.className = 'order-item-row';
      row.innerHTML = `
        <div class="order-item-info">
          <span class="order-item-cat">${item.category}</span>
          <span class="order-item-name">${item.name}</span>
        </div>
        <div class="order-qty-controls">
          <button class="qty-btn" data-action="dec" data-id="${item.id}">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" data-action="inc" data-id="${item.id}">+</button>
        </div>
        <button class="remove-item-btn" data-id="${item.id}" aria-label="Remove">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6l-1 14H6L5 6"/>
            <path d="M10 11v6M14 11v6"/>
            <path d="M9 6V4h6v2"/>
          </svg>
        </button>
      `;

      // Events
      row.querySelectorAll('[data-action]').forEach(btn => {
        btn.addEventListener('click', () => {
          const delta = btn.dataset.action === 'inc' ? 1 : -1;
          changeQty(btn.dataset.id, delta);
        });
      });

      row.querySelector('.remove-item-btn').addEventListener('click', () => {
        removeItem(row.querySelector('.remove-item-btn').dataset.id);
      });

      list.appendChild(row);
    });

    updateUI();
  }

  // ── FEEDBACK FLASH ──
  function showAddFeedback() {
    const fab = document.getElementById('order-fab');
    if (!fab) return;
    fab.style.borderColor = 'var(--color-gold)';
    setTimeout(() => { fab.style.borderColor = ''; }, 600);
  }

  // ── DRAWER OPEN / CLOSE ──
  function openDrawer() {
    const drawer = document.getElementById('order-drawer');
    if (!drawer) return;
    renderDrawer();
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeDrawer() {
    const drawer = document.getElementById('order-drawer');
    if (!drawer) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  // ── FINISH ORDER / SUMMARY ──
  function finishOrder() {
    closeDrawer();
    const screen = document.getElementById('order-summary-screen');
    if (!screen) return;

    const orderNum = 2000 + Math.floor(Math.random() * 1000);
    const numEl = document.getElementById('oss-order-num');
    if (numEl) numEl.textContent = `Order #${orderNum}`;

    const itemsEl = document.getElementById('oss-items');
    if (itemsEl) {
      itemsEl.innerHTML = items.map(item => `
        <div class="oss-item">
          <span class="oss-item-name">${item.name}</span>
          <span class="oss-item-qty">×${item.qty}</span>
        </div>
      `).join('');
    }

    screen.style.display = 'flex';

    // Clear order after showing
    items = [];
    save();
    updateUI();
  }

  // ── INIT ──
  function init() {
    // Order FAB
    document.getElementById('order-fab')?.addEventListener('click', openDrawer);

    // Drawer close
    document.getElementById('drawer-close-btn')?.addEventListener('click', closeDrawer);
    document.getElementById('order-backdrop')?.addEventListener('click', closeDrawer);

    // Finish order
    document.getElementById('btn-finish-order')?.addEventListener('click', finishOrder);

    // New order
    document.getElementById('btn-new-order')?.addEventListener('click', () => {
      const screen = document.getElementById('order-summary-screen');
      if (screen) screen.style.display = 'none';
    });

    updateUI();
  }

  return { init, addItem, openDrawer, closeDrawer, totalCount };
})();

document.addEventListener('DOMContentLoaded', () => Order.init());
