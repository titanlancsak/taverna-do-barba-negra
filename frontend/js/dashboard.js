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

  const CAT_ORDER = ['media', 'network', 'dev', 'learn', 'utility', 'security', 'text', 'data', 'files', 'design', 'sns'];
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
  function catnav(cats, all) {
    let chips = `<button type="button" class="tv-catchip active" data-filter="all">すべて <span class="tv-catn">${all.length}</span></button>`;
    for (const key of CAT_ORDER) {
      const meta = cats[key];
      if (!meta) continue;
      const n = all.filter((t) => t.cat === key).length;
      if (!n) continue;
      chips += `<button type="button" class="tv-catchip" data-filter="${key}" style="--card-accent:${meta.color}">` +
        `<span class="tv-catdot" style="background:${meta.color}"></span>${meta.label} <span class="tv-catn">${n}</span></button>`;
    }
    return `<div class="tv-catnav">${chips}</div>`;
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

    // Filtro por categoria (barra de chips, só na página completa).
    const chips = scope.querySelectorAll('.tv-catchip');
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        chips.forEach((c) => c.classList.toggle('active', c === chip));
        const f = chip.dataset.filter;
        scope.querySelectorAll('.tv-sec').forEach((sec) => {
          sec.style.display = (f === 'all' || sec.dataset.cat === f) ? '' : 'none';
        });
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
