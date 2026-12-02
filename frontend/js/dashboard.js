/* ============================================================================
   Dashboard da home — launcher de ferramentas estilo Jellykit.
   Renderiza em #tool-dashboard: hero + busca (⌘K), favoritos, recentes e
   as categorias com contadores. Só roda na index.
   Depende de tools-data.js (catálogo/favoritos/recentes) e de
   window.TAVERNA_NAV (session.js, já setado de forma síncrona).
   ========================================================================== */
(function () {
  const root = document.getElementById('tool-dashboard');
  if (!root || typeof window.tavernaGetCatalog !== 'function') return;

  const CAT_ORDER = ['media', 'network', 'dev', 'learn', 'utility', 'security', 'text', 'design', 'sns'];

  function catalog() { return window.tavernaGetCatalog(); }
  function byBase(base) { return catalog().find((t) => t.base === base); }

  // Card de uma ferramenta. `faded` deixa a estrela só aparecer no hover.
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
    return `
      <section class="tv-sec">
        <h2 class="tv-sec-title">${dot}${title}${badge}</h2>
        <div class="tv-grid">${tools.map(card).join('')}</div>
      </section>`;
  }

  function render() {
    const all = catalog();
    const cats = window.TAVERNA_CATEGORIES || {};

    const favs = window.tavernaFavs().map(byBase).filter(Boolean);
    const recent = window.tavernaRecent().map(byBase).filter(Boolean)
      .filter((t) => !window.tavernaIsFav(t.base)); // não repetir o que já é favorito

    let html = `
      <div class="tv-hero">
        <p class="tv-hero-kicker">オールインワン・ツールボックス</p>
        <h1 class="tv-hero-title">必要なものすべて。<br>ブラウザの中に。</h1>
        <p class="tv-hero-sub">画像・動画・音声・ネットワーク・開発ツール。すべてここに。</p>
        <button id="tv-search-btn" type="button">
          <span>🔍 ツールを検索…</span>
          <kbd>⌘K</kbd>
        </button>
      </div>`;

    html += section('⭐ お気に入り', favs);
    html += section('🕑 最近使ったツール', recent);

    for (const key of CAT_ORDER) {
      const meta = cats[key];
      if (!meta) continue;
      const tools = all.filter((t) => t.cat === key);
      html += section(meta.label, tools, { color: meta.color });
    }

    root.innerHTML = html;
    wire();
  }

  function wire() {
    const btn = root.querySelector('#tv-search-btn');
    if (btn) btn.addEventListener('click', () => {
      if (typeof window.tavernaOpenLauncher === 'function') window.tavernaOpenLauncher();
    });

    // Estrela de favorito — não navega, só alterna e re-renderiza.
    root.querySelectorAll('.tv-fav').forEach((b) => {
      b.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        window.tavernaToggleFav(b.dataset.fav);
        render();
      });
    });

    // Clicar no card registra como "recente" antes de navegar.
    root.querySelectorAll('.tv-card').forEach((a) => {
      a.addEventListener('click', () => window.tavernaPushRecent(a.dataset.base));
    });
  }

  render();
})();
