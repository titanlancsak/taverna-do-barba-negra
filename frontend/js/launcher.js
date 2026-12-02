/* ============================================================================
   Command palette (⌘K / Ctrl+K) — abre em qualquer página, busca e abre as
   ferramentas pelo teclado. Inspirado no ⌘K do Jellykit.
   Depende de tools-data.js (catálogo) e de window.TAVERNA_NAV (session.js).
   Carregado globalmente por session.js. Injeta o próprio CSS.
   ========================================================================== */
(function () {
  if (window.__tavernaLauncher) return;
  window.__tavernaLauncher = true;

  // Registra a página atual como "recente" (se for uma ferramenta do catálogo).
  function recordVisit() {
    if (typeof window.tavernaPushRecent !== 'function') return;
    const base = window.tavernaBasename(window.location.pathname);
    window.tavernaPushRecent(base);
  }

  function injectStyles() {
    if (document.getElementById('taverna-launcher-styles')) return;
    const css = `
      #tv-launcher-overlay {
        position: fixed; inset: 0; z-index: 10000;
        display: none; align-items: flex-start; justify-content: center;
        padding: 14vh 16px 16px;
        background: rgba(10, 8, 24, 0.62); backdrop-filter: blur(4px);
      }
      #tv-launcher-overlay.open { display: flex; }
      #tv-launcher {
        width: 100%; max-width: 560px;
        background: var(--surface-strong, rgba(32, 27, 60, 0.96));
        border: 1px solid var(--border-strong, rgba(242, 166, 92, 0.42));
        border-radius: var(--radius, 14px);
        box-shadow: 0 24px 70px rgba(0, 0, 0, 0.6);
        overflow: hidden; animation: tvl-in 0.14s ease-out;
      }
      @keyframes tvl-in { from { transform: translateY(-8px); opacity: 0; } to { transform: none; opacity: 1; } }
      #tv-launcher-input {
        width: 100%; box-sizing: border-box;
        padding: 16px 18px; border: 0; outline: none;
        background: transparent; color: var(--text, #f0eef8);
        font-size: 1.05rem; font-family: inherit;
        border-bottom: 1px solid var(--border, rgba(242, 166, 92, 0.16));
      }
      #tv-launcher-input::placeholder { color: var(--text-faint, #8882a6); }
      #tv-launcher-list { max-height: 50vh; overflow-y: auto; padding: 6px; }
      .tvl-item {
        display: flex; align-items: center; gap: 12px;
        padding: 10px 12px; border-radius: 10px; cursor: pointer;
        color: var(--text, #f0eef8); text-decoration: none;
      }
      .tvl-item .tvl-icon { font-size: 1.25rem; width: 28px; text-align: center; }
      .tvl-item .tvl-label { font-weight: 600; }
      .tvl-item .tvl-desc { color: var(--text-faint, #8882a6); font-size: 0.82rem; }
      .tvl-item .tvl-cat {
        margin-left: auto; font-size: 0.7rem; padding: 2px 8px; border-radius: 999px;
        background: rgba(255, 255, 255, 0.06); color: var(--text-dim, #bdb6d6);
        border: 1px solid rgba(255, 255, 255, 0.08); white-space: nowrap;
      }
      .tvl-item.active, .tvl-item:hover { background: var(--surface-hover, rgba(58, 50, 104, 0.55)); }
      .tvl-empty { padding: 22px; text-align: center; color: var(--text-faint, #8882a6); }
      #tv-launcher-hint {
        display: flex; gap: 14px; padding: 8px 14px; font-size: 0.72rem;
        color: var(--text-faint, #8882a6); border-top: 1px solid var(--border, rgba(242, 166, 92, 0.16));
      }
      #tv-launcher-hint kbd {
        background: rgba(255, 255, 255, 0.08); border-radius: 4px; padding: 1px 6px;
        font-family: var(--font-mono, monospace); border: 1px solid rgba(255, 255, 255, 0.12);
      }
    `;
    const style = document.createElement('style');
    style.id = 'taverna-launcher-styles';
    style.textContent = css;
    document.head.appendChild(style);
  }

  let overlay, input, list, items = [], active = 0;

  function build() {
    injectStyles();
    overlay = document.createElement('div');
    overlay.id = 'tv-launcher-overlay';
    overlay.innerHTML = `
      <div id="tv-launcher" role="dialog" aria-label="ツール検索">
        <input id="tv-launcher-input" type="text" placeholder="ツールを検索…" autocomplete="off" aria-label="検索">
        <div id="tv-launcher-list" role="listbox"></div>
        <div id="tv-launcher-hint">
          <span><kbd>↑</kbd><kbd>↓</kbd> 移動</span>
          <span><kbd>Enter</kbd> 開く</span>
          <span><kbd>Esc</kbd> 閉じる</span>
        </div>
      </div>`;
    document.body.appendChild(overlay);
    input = overlay.querySelector('#tv-launcher-input');
    list = overlay.querySelector('#tv-launcher-list');

    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    input.addEventListener('input', () => render(input.value));
    input.addEventListener('keydown', onKey);
  }

  function matches(query) {
    const all = window.tavernaGetCatalog ? window.tavernaGetCatalog() : [];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter((t) =>
      t.label.toLowerCase().includes(q) ||
      t.base.includes(q) ||
      (t.desc || '').toLowerCase().includes(q)
    );
  }

  function render(query) {
    items = matches(query);
    active = 0;
    const cats = window.TAVERNA_CATEGORIES || {};
    if (!items.length) {
      list.innerHTML = '<div class="tvl-empty">見つかりませんでした</div>';
      return;
    }
    list.innerHTML = items.map((t, i) => {
      const c = cats[t.cat] || {};
      return `<a class="tvl-item${i === 0 ? ' active' : ''}" role="option" href="${t.href}" data-i="${i}">
        <span class="tvl-icon">${t.icon || '🔧'}</span>
        <span>
          <span class="tvl-label">${t.label}</span><br>
          <span class="tvl-desc">${t.desc || ''}</span>
        </span>
        <span class="tvl-cat" style="color:${c.color || 'inherit'}">${c.label || ''}</span>
      </a>`;
    }).join('');
    list.querySelectorAll('.tvl-item').forEach((el) => {
      el.addEventListener('mouseenter', () => setActive(Number(el.dataset.i)));
      el.addEventListener('click', (e) => { e.preventDefault(); open(items[Number(el.dataset.i)]); });
    });
  }

  function setActive(i) {
    const els = list.querySelectorAll('.tvl-item');
    if (!els.length) return;
    active = (i + els.length) % els.length;
    els.forEach((el, idx) => el.classList.toggle('active', idx === active));
    els[active].scrollIntoView({ block: 'nearest' });
  }

  function onKey(e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
    else if (e.key === 'Enter') { e.preventDefault(); if (items[active]) open(items[active]); }
    else if (e.key === 'Escape') { e.preventDefault(); close(); }
  }

  function open(tool) {
    if (!tool) return;
    if (typeof window.tavernaPushRecent === 'function') window.tavernaPushRecent(tool.base);
    window.location.href = tool.href;
  }

  function toggle() { overlay.classList.contains('open') ? close() : openPalette(); }
  function openPalette() {
    overlay.classList.add('open');
    input.value = '';
    render('');
    input.focus();
  }
  function close() { overlay.classList.remove('open'); }

  function init() {
    recordVisit();
    build();
    // ⌘K / Ctrl+K abre/fecha de qualquer lugar.
    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        toggle();
      }
    });
    window.tavernaOpenLauncher = openPalette; // o dashboard usa isto no botão de busca
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
