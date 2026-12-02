/* Code to image — renderiza código destacado num canvas e exporta PNG. Client-side. */
(function () {
  const code = document.getElementById('ci-code');
  if (!code) return;
  const canvas = document.getElementById('ci-canvas');
  const dl = document.getElementById('ci-download');
  const themeSel = document.getElementById('ci-theme');

  const THEMES = {
    dark: { bg: '#1b1738', text: '#e6e1ff', kw: '#f2a65c', str: '#7ee787', com: '#8b84b8', num: '#79c0ff' },
    light: { bg: '#f6f6fb', text: '#1b1738', kw: '#c0392b', str: '#2e7d32', com: '#8a8a8a', num: '#1565c0' },
    ocean: { bg: '#0b2545', text: '#d6e4ff', kw: '#ffd166', str: '#80ed99', com: '#5c7aa8', num: '#8ecae6' },
  };

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  function drawLine(ctx, line, x, y, theme) {
    const re = /(\/\/.*$|#.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(const|let|var|function|return|if|else|for|while|class|new|import|export|from|async|await|true|false|null|undefined|this|typeof|def|print|public|private|void|int|string)\b|\b(\d+(?:\.\d+)?)\b/g;
    let last = 0, m, cx = x;
    const push = (txt, color) => { ctx.fillStyle = color; ctx.fillText(txt, cx, y); cx += ctx.measureText(txt).width; };
    while ((m = re.exec(line))) {
      if (m.index > last) push(line.slice(last, m.index), theme.text);
      if (m[1]) push(m[1], theme.com);
      else if (m[2]) push(m[2], theme.str);
      else if (m[3]) push(m[3], theme.kw);
      else if (m[4]) push(m[4], theme.num);
      last = re.lastIndex;
    }
    if (last < line.length) push(line.slice(last), theme.text);
  }

  function draw() {
    const theme = THEMES[themeSel.value] || THEMES.dark;
    const lines = code.value.replace(/\t/g, '  ').split('\n');
    const fontSize = 16, lineH = 24, padX = 28, padTop = 54, padBottom = 24;
    const font = `${fontSize}px ui-monospace, Menlo, Consolas, monospace`;
    const ctx = canvas.getContext('2d');
    ctx.font = font;
    let maxW = 0;
    lines.forEach((l) => { maxW = Math.max(maxW, ctx.measureText(l).width); });
    const W = Math.min(1200, Math.max(360, Math.ceil(maxW) + padX * 2));
    const H = padTop + lines.length * lineH + padBottom;
    canvas.width = W; canvas.height = H;
    ctx.fillStyle = theme.bg; roundRect(ctx, 0, 0, W, H, 16); ctx.fill();
    ['#ff5f56', '#ffbd2e', '#27c93f'].forEach((c, i) => {
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(26 + i * 22, 26, 7, 0, Math.PI * 2); ctx.fill();
    });
    ctx.font = font; ctx.textBaseline = 'middle';
    lines.forEach((line, idx) => drawLine(ctx, line, padX, padTop + idx * lineH + lineH / 2, theme));
    canvas.toBlob((b) => {
      if (dl._u) URL.revokeObjectURL(dl._u);
      dl._u = URL.createObjectURL(b); dl.href = dl._u; dl.download = 'code.png';
    });
  }
  [code, themeSel].forEach((e) => e.addEventListener('input', draw));
  draw();
})();
