/* ============================================================================
   Launcher de ferramentas. Dois modos:
   - COMPACTO (#tool-dashboard, na home): poucas ferramentas em destaque na
     coluna esquerda + link "すべてのツール →" para a página completa.
   - COMPLETO (#all-tools, em pages/tools.html): hero + favoritos + recentes +
     todas as categorias com contadores.
   Depende de tools-data.js (catálogo/favoritos/recentes) e de
   window.TAVERNA_NAV (session.js, já setado de forma síncrona).
   ========================================================================== */
(function () {
  const fullRoot = document.getElementById('all-tools');
  const miniRoot = document.getElementById('tool-dashboard');
  const root = fullRoot || miniRoot;
  if (!root || typeof window.tavernaGetCatalog !== 'function') return;

  const CAT_ORDER = ['image', 'imgconv', 'social', 'design', 'media', 'text', 'utility', 'dev', 'security', 'data', 'network', 'files', 'learn', 'sns'];
  const MINI_MAX = 7;

  function catalog() { return window.tavernaGetCatalog(); }
  function byBase(base) { return catalog().find((t) => t.base === base); }

  // Caminho para as ferramentas (ex.: "pages/" na home, "" dentro de pages/).
  function toolsPrefix() {
    const all = catalog();
    if (!all.length) return 'pages/';
    const h = all[0].href;
    return h.slice(0, h.lastIndexOf('/') + 1);
  }

  // Card grande (página completa). `faded` deixa a estrela só no hover.
  function card(tool) {
    const cats = window.TAVERNA_CATEGORIES || {};
    const color = (cats[tool.cat] || {}).color || 'var(--accent)';
    const fav = window.tavernaIsFav(tool.base);
    return `
      <a class="tv-card" href="${tool.href}" data-base="${tool.base}" style="--card-accent:${color}">
        <button class="tv-fav${fav ? ' on' : ''}" data-fav="${tool.base}" title="お気に入り"
                aria-label="お気に入り" aria-pressed="${fav}">${fav ? '★' : '☆'}</button>
        <span class="tv-card-icon">${tool.icon || '🔧'}</span>
        <span class="tv-card-label">${tool.label}</span>
        <span class="tv-card-desc">${tool.desc || ''}</span>
      </a>`;
  }

  function section(title, tools, opts = {}) {
    if (!tools.length) return '';
    const badge = opts.color
      ? `<span class="tv-count" style="background:${opts.color}">${tools.length}</span>`
      : (opts.count ? `<span class="tv-count">${tools.length}</span>` : '');
    const dot = opts.color ? `<span class="tv-dot" style="background:${opts.color}"></span>` : '';
    const cat = opts.cat ? ` data-cat="${opts.cat}"` : '';
    return `
      <section class="tv-sec"${cat}>
        <h2 class="tv-sec-title">${dot}${title}${badge}</h2>
        <div class="tv-grid">${tools.map(card).join('')}</div>
      </section>`;
  }

  // Barra de filtro por categoria (só na página completa).
  const CAT_KEY = 'taverna_tools_cat';

  function chip(filter, label, n, color) {
    const accent = color ? ` style="--card-accent:${color}"` : '';
    const dot = color ? `<span class="tv-catdot" style="background:${color}"></span>` : '';
    return `<button type="button" class="tv-catchip" aria-pressed="false" data-filter="${filter}"${accent}>` +
      `${dot}${label} <span class="tv-catn">${n}</span></button>`;
  }

  function catnav(cats, all) {
    let chips = chip('all', 'すべて', all.length, null);
    for (const key of CAT_ORDER) {
      const meta = cats[key];
      if (!meta) continue;
      const n = all.filter((t) => t.cat === key).length;
      if (!n) continue;
      chips += chip(key, meta.label, n, meta.color);
    }
    return `<div class="tv-catnav" role="group" aria-label="カテゴリで絞り込む">${chips}</div>`;
  }

  function filterValid(scope, key) {
    return key === 'all' || !!scope.querySelector('.tv-catchip[data-filter="' + key + '"]');
  }

  function applyFilter(scope, key) {
    scope.querySelectorAll('.tv-catchip').forEach((c) => {
      const on = c.dataset.filter === key;
      c.classList.toggle('active', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    scope.querySelectorAll('.tv-sec').forEach((sec) => {
      sec.style.display = (key === 'all' || sec.dataset.cat === key) ? '' : 'none';
    });
  }

  // Linha compacta (sidebar da home).
  function miniRow(tool) {
    const cats = window.TAVERNA_CATEGORIES || {};
    const color = (cats[tool.cat] || {}).color || 'var(--accent)';
    return `
      <a class="tv-mini" href="${tool.href}" data-base="${tool.base}" style="--card-accent:${color}">
        <span class="tv-mini-icon">${tool.icon || '🔧'}</span>
        <span class="tv-mini-label">${tool.label}</span>
      </a>`;
  }

  // ---- Modo completo (pages/tools.html) ----
  function renderFull() {
    const all = catalog();
    const cats = window.TAVERNA_CATEGORIES || {};
    const favs = window.tavernaFavs().map(byBase).filter(Boolean);
    const recent = window.tavernaRecent().map(byBase).filter(Boolean)
      .filter((t) => !window.tavernaIsFav(t.base));

    let html = `
      <div class="tv-hero">
        <p class="tv-hero-kicker">オールインワン・ツールボックス</p>
        <h1 class="tv-hero-title">必要なものすべて。<br>ブラウザの中に。</h1>
        <p class="tv-hero-sub">画像・動画・音声・ネットワーク・開発ツール。すべてここに。</p>
        <button id="tv-search-btn" type="button" class="js-tool-search">
          <span>🔍 ツールを検索…</span>
          <kbd>⌘K</kbd>
        </button>
      </div>`;

    html += catnav(cats, all);
    html += section('⭐ お気に入り', favs, { cat: 'fav' });
    html += section('🕑 最近使ったツール', recent, { cat: 'recent' });
    for (const key of CAT_ORDER) {
      const meta = cats[key];
      if (!meta) continue;
      html += section(meta.label, all.filter((t) => t.cat === key), { color: meta.color, cat: key });
    }

    fullRoot.innerHTML = html;
    wire(fullRoot);
    // Restaura o filtro: hash da URL > última escolha salva > tudo.
    let restore = (location.hash || '').replace(/^#/, '');
    if (!filterValid(fullRoot, restore)) {
      restore = '';
      try { const s = localStorage.getItem(CAT_KEY); if (s && filterValid(fullRoot, s)) restore = s; } catch (_) {}
    }
    applyFilter(fullRoot, restore || 'all');
    positionCatnav();
  }

  // Ancora a barra de filtro logo abaixo do header fixo (altura real).
  function positionCatnav() {
    const nav = fullRoot && fullRoot.querySelector('.tv-catnav');
    const header = document.querySelector('header');
    if (nav && header) nav.style.top = header.offsetHeight + 'px';
  }

  // ---- Modo compacto (home) ----
  function renderCompact() {
    const all = catalog();
    const favs = window.tavernaFavs().map(byBase).filter(Boolean);
    const recent = window.tavernaRecent().map(byBase).filter(Boolean)
      .filter((t) => !window.tavernaIsFav(t.base));

    // Favoritos → recentes → começo do catálogo, sem repetir, até MINI_MAX.
    const picked = [];
    const seen = new Set();
    const add = (t) => { if (t && !seen.has(t.base)) { seen.add(t.base); picked.push(t); } };
    favs.forEach(add);
    recent.forEach(add);
    for (const t of all) { if (picked.length >= MINI_MAX) break; add(t); }

    const html = `
      <div class="tv-mini-head">
        <h2 class="tv-mini-title">ツール</h2>
        <button type="button" class="tv-mini-search js-tool-search"
                title="ツールを検索" aria-label="ツールを検索">🔍 <kbd>⌘K</kbd></button>
      </div>
      <div class="tv-mini-list">${picked.slice(0, MINI_MAX).map(miniRow).join('')}</div>
      <a class="tv-more" href="${toolsPrefix()}tools.html"><span>すべてのツール</span> →</a>`;

    miniRoot.innerHTML = html;
    wire(miniRoot);
  }

  function wire(scope) {
    const btn = scope.querySelector('.js-tool-search');
    if (btn) btn.addEventListener('click', () => {
      if (typeof window.tavernaOpenLauncher === 'function') window.tavernaOpenLauncher();
    });

    // Filtro por categoria: aplica, guarda a escolha e reflete na URL (deep-link).
    scope.querySelectorAll('.tv-catchip').forEach((c) => {
      c.addEventListener('click', () => {
        const f = c.dataset.filter;
        applyFilter(scope, f);
        try { localStorage.setItem(CAT_KEY, f); } catch (_) {}
        try {
          if (f === 'all') history.replaceState(null, '', location.pathname + location.search);
          else history.replaceState(null, '', '#' + f);
        } catch (_) {}
      });
    });

    // Estrela de favorito — não navega, só alterna e re-renderiza.
    scope.querySelectorAll('.tv-fav').forEach((b) => {
      b.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        window.tavernaToggleFav(b.dataset.fav);
        (fullRoot ? renderFull : renderCompact)();
      });
    });

    // Clicar numa ferramenta registra como "recente" antes de navegar.
    scope.querySelectorAll('.tv-card, .tv-mini').forEach((a) => {
      a.addEventListener('click', () => window.tavernaPushRecent(a.dataset.base));
    });
  }

  if (fullRoot) {
    renderFull();
    window.addEventListener('resize', positionCatnav);
  } else {
    renderCompact();
  }
})();
