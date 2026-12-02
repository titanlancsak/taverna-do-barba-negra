function getToken() {
  return localStorage.getItem('taverna_token');
}

function getUser() {
  const raw = localStorage.getItem('taverna_user');
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (err) {
    // taverna_user corrompido: não deixa o JSON.parse quebrar a montagem da nav
    // (e, por tabela, a página inteira). Limpa e trata como deslogado.
    console.warn('taverna_user inválido no localStorage; limpando.', err);
    localStorage.removeItem('taverna_user');
    return null;
  }
}

function logout() {
  localStorage.removeItem('taverna_token');
  localStorage.removeItem('taverna_user');
  window.location.reload();
}

// Monta o cabeçalho: menu "SNS" à esquerda, título no centro, menu "ツール" (ferramentas) à direita.
function buildNav() {
  const header = document.querySelector('header');
  if (!header) return;

  const isInPages = window.location.pathname.includes('/pages/');
  const prefix = isInPages ? '' : 'pages/';   // caminho para páginas em /pages/
  const rootPrefix = isInPages ? '../' : '';   // caminho para a home

  // Remove qualquer nav antigo (links hardcoded no HTML) e evita duplicar em recarga
  header.querySelectorAll('nav, .nav-side').forEach(n => n.remove());

  const token = getToken();
  const user = getUser();

  // Ferramentas (menu da direita) — sempre disponíveis
  const tools = [
    ['画像コンバーター', `${prefix}image-converter.html`],
    ['動画・音声ダウンローダー', `${prefix}video-downloader.html`],
    ['音声コンバーター', `${prefix}audio-converter.html`],
    ['音楽プレーヤー', `${prefix}music-player.html`],
    ['QRコードジェネレーター', `${prefix}qr-generator.html`],
    ['サブネット計算機', `${prefix}subnet-calculator.html`],
    ['無料の本', `${prefix}free-books.html`],
    ['Linuxディストロ', `${prefix}linux-distros.html`],
    ['便利なスクリプト', `${prefix}scripts.html`],
    ['Linuxラボ', `${prefix}linux-lab.html`],
    ['Ciscoラボ', `${prefix}cisco-lab.html`],
    ['パスワードジェネレーター', `${prefix}password-generator.html`],
    ['JSONフォーマッター', `${prefix}json-formatter.html`],
    ['Base64エンコーダー', `${prefix}base64.html`],
    ['文字数カウンター', `${prefix}char-counter.html`],
    ['カラーピッカー', `${prefix}color-picker.html`]
  ];

  // SNS (menu da esquerda) — depende de estar logado
  const snsItems = token && user
    ? [
        ['ホーム', `${rootPrefix}index.html`],
        ['フレンド・チャット', `${prefix}friends.html`],
        ['イベント', `${prefix}events.html`],
        ['キャンパス', `${prefix}campus.html`],
        ['タイピングゲーム', `${prefix}typing.html`],
        ['マイプロフィール', `${prefix}profile.html`],
        ['サイト紹介', `${rootPrefix}intro.html`]
      ]
    : [
        ['ホーム', `${rootPrefix}index.html`],
        ['ログイン', `${prefix}login.html`],
        ['新規登録', `${prefix}register.html`]
      ];

  // Link do painel de admin, só pra conta admin
  if (token && user && (user.email || '').toLowerCase() === 'g024c1025@g.neec.ac.jp') {
    snsItems.push(['管理', `${prefix}admin.html`]);
  }

  // Fonte única da lista de links (consumida pelo dashboard da home e pelo
  // launcher ⌘K, via tools-data.js). Setado de forma síncrona aqui.
  window.TAVERNA_NAV = { tools, snsItems };

  function buildPanel(items) {
    const panel = document.createElement('div');
    panel.className = 'nav-panel';
    panel.setAttribute('role', 'menu');
    items.forEach(([label, href]) => {
      const a = document.createElement('a');
      a.href = href;
      a.textContent = label;
      a.setAttribute('role', 'menuitem');
      panel.appendChild(a);
    });
    return panel;
  }

  // ----- Lado esquerdo: SNS -----
  const left = document.createElement('div');
  left.className = 'nav-side nav-left';

  const snsBtn = document.createElement('button');
  snsBtn.className = 'nav-menu-btn';
  snsBtn.textContent = 'SNS ▾';
  snsBtn.setAttribute('aria-haspopup', 'true');
  snsBtn.setAttribute('aria-expanded', 'false');

  const snsPanel = buildPanel(snsItems);

  if (token && user) {
    const acct = document.createElement('span');
    acct.className = 'nav-account';
    acct.textContent = `👤 ${user.email}`;
    snsPanel.appendChild(acct);

    const logoutLink = document.createElement('a');
    logoutLink.href = '#';
    logoutLink.textContent = 'ログアウト';
    logoutLink.setAttribute('role', 'menuitem');
    logoutLink.addEventListener('click', (e) => {
      e.preventDefault();
      logout();
    });
    snsPanel.appendChild(logoutLink);
  }

  left.appendChild(snsBtn);
  left.appendChild(snsPanel);

  // Caixa de pesquisa global (só logado) — o comportamento fica no search.js
  if (token && user) {
    const search = document.createElement('div');
    search.id = 'global-search';
    search.innerHTML = `
      <input type="text" id="global-search-input" placeholder="検索" autocomplete="off">
      <div id="global-search-results"></div>
    `;
    left.appendChild(search);
  }

  // ----- Lado direito: Ferramentas -----
  const right = document.createElement('div');
  right.className = 'nav-side nav-right';

  const toolsBtn = document.createElement('button');
  toolsBtn.className = 'nav-menu-btn';
  toolsBtn.textContent = 'ツール ▾';
  toolsBtn.setAttribute('aria-haspopup', 'true');
  toolsBtn.setAttribute('aria-expanded', 'false');

  const toolsPanel = buildPanel(tools);

  right.appendChild(toolsBtn);
  right.appendChild(toolsPanel);

  // Insere: esquerda antes do título, direita depois
  const h1 = header.querySelector('h1');
  if (h1) header.insertBefore(left, h1);
  else header.prepend(left);
  header.appendChild(right);

  // Abrir/fechar os menus
  function syncAria() {
    snsBtn.setAttribute('aria-expanded', String(snsPanel.classList.contains('open')));
    toolsBtn.setAttribute('aria-expanded', String(toolsPanel.classList.contains('open')));
  }
  function closeMenus() {
    snsPanel.classList.remove('open');
    toolsPanel.classList.remove('open');
    syncAria();
  }
  function toggle(panel, other) {
    return (e) => {
      e.stopPropagation();
      other.classList.remove('open');
      panel.classList.toggle('open');
      syncAria();
    };
  }
  snsBtn.addEventListener('click', toggle(snsPanel, toolsPanel));
  toolsBtn.addEventListener('click', toggle(toolsPanel, snsPanel));
  [snsPanel, toolsPanel].forEach(p => p.addEventListener('click', (e) => e.stopPropagation()));
  document.addEventListener('click', closeMenus);
  // Esc fecha os menus e devolve o foco ao botão correspondente
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const snsWasOpen = snsPanel.classList.contains('open');
    const toolsWasOpen = toolsPanel.classList.contains('open');
    if (!snsWasOpen && !toolsWasOpen) return;
    closeMenus();
    if (snsWasOpen) snsBtn.focus();
    else if (toolsWasOpen) toolsBtn.focus();
  });
}

buildNav();


// Fundo de vídeo (taverna) em loop — só na página de perfil, atrás de tudo e escurecido pelo CSS
function addSiteBackground() {
  if (!window.location.pathname.includes('profile.html')) return; // só no perfil
  if (document.getElementById('site-bg')) return;

  // Pula o vídeo de fundo (pesado) no mobile, com movimento reduzido ou em
  // economia de dados — o CSS já cai num fundo escuro estático nesses casos.
  const mq = (q) => typeof window.matchMedia === 'function' && window.matchMedia(q).matches;
  const saveData = navigator.connection && navigator.connection.saveData;
  if (mq('(max-width: 700px)') || mq('(prefers-reduced-motion: reduce)') || saveData) return;

  const isInPages = window.location.pathname.includes('/pages/');
  const src = (isInPages ? '../' : '') + 'assets/img/tavern-bg.mp4';

  const bg = document.createElement('div');
  bg.id = 'site-bg';

  const video = document.createElement('video');
  video.autoplay = true;
  video.muted = true;         // obrigatório pro autoplay não ser bloqueado
  video.loop = true;
  video.setAttribute('playsinline', ''); // iOS não abre em tela cheia
  video.src = src;

  bg.appendChild(video);
  document.body.prepend(bg);
}
addSiteBackground();


// Carrega o sistema de notificações (sino) se o usuário estiver logado
if (localStorage.getItem('taverna_token')) {
  const isInPages = window.location.pathname.includes('/pages/');

  const loadNotifScript = () => {
    const notifScript = document.createElement('script');
    notifScript.src = isInPages ? '../js/notifications.js' : 'js/notifications.js';
    document.body.appendChild(notifScript);
  };

  // Páginas como chat/groups já incluem o socket.io. Só carrega do CDN se ainda não existir.
  if (typeof io !== 'undefined') {
    loadNotifScript();
  } else {
    const socketIoScript = document.createElement('script');
    socketIoScript.src = 'https://cdn.socket.io/4.7.5/socket.io.min.js';
    socketIoScript.onload = loadNotifScript;
    document.body.appendChild(socketIoScript);
  }

  // Pesquisa global
  const searchScript = document.createElement('script');
  searchScript.src = isInPages ? '../js/search.js' : 'js/search.js';
  document.body.appendChild(searchScript);
}

// i18n (tradução da UI + seletor de idioma) — em todas as páginas com nav,
// logado ou não. Carregado após buildNav() para traduzir o menu já montado.
(function () {
  const isInPages = window.location.pathname.includes('/pages/');
  const i18nScript = document.createElement('script');
  i18nScript.src = isInPages ? '../js/i18n.js' : 'js/i18n.js';
  document.body.appendChild(i18nScript);
})();

// Catálogo de ferramentas + command palette (⌘K) — em todas as páginas.
// tools-data.js primeiro (define o catálogo/favoritos), launcher.js depois.
(function () {
  const base = window.location.pathname.includes('/pages/') ? '../js/' : 'js/';
  const dataScript = document.createElement('script');
  dataScript.src = base + 'tools-data.js';
  dataScript.onload = () => {
    const launcher = document.createElement('script');
    launcher.src = base + 'launcher.js';
    document.body.appendChild(launcher);
  };
  document.body.appendChild(dataScript);
})();
