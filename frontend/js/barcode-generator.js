/* Gerador de código de barras Code 39 (SVG). Client-side, ao vivo. */
(function () {
  const inp = document.getElementById('bc-input');
  if (!inp) return;
  const svg = document.getElementById('bc-svg');
  const statusEl = document.getElementById('bc-status');

  const PAT = {
    '0': 'nnnwwnwnn', '1': 'wnnwnnnnw', '2': 'nnwwnnnnw', '3': 'wnwwnnnnn', '4': 'nnnwwnnnw',
    '5': 'wnnwwnnnn', '6': 'nnwwwnnnn', '7': 'nnnwnnwnw', '8': 'wnnwnnwnn', '9': 'nnwwnnwnn',
    A: 'wnnnnwnnw', B: 'nnwnnwnnw', C: 'wnwnnwnnn', D: 'nnnnwwnnw', E: 'wnnnwwnnn', F: 'nnwnwwnnn',
    G: 'nnnnnwwnw', H: 'wnnnnwwnn', I: 'nnwnnwwnn', J: 'nnnnwwwnn', K: 'wnnnnnnww', L: 'nnwnnnnww',
    M: 'wnwnnnnwn', N: 'nnnnwnnww', O: 'wnnnwnnwn', P: 'nnwnwnnwn', Q: 'nnnnnnwww', R: 'wnnnnnwwn',
    S: 'nnwnnnwwn', T: 'nnnnwnwwn', U: 'wwnnnnnnw', V: 'nwwnnnnnw', W: 'wwwnnnnnn', X: 'nwnnwnnnw',
    Y: 'wwnnwnnnn', Z: 'nwwnwnnnn', '-': 'nwnnnnwnw', '.': 'wwnnnnwnn', ' ': 'nwwnnnwnn',
    $: 'nwnwnwnnn', '/': 'nwnwnnnwn', '+': 'nwnnnwnwn', '%': 'nnnwnwnwn', '*': 'nwnnwnwnn',
  };

  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  function run() {
    statusEl.className = 'tool-status'; statusEl.textContent = '';
    const text = inp.value.toUpperCase();
    if (!text) { svg.innerHTML = ''; return; }
    for (const c of text) {
      if (!(c in PAT) || c === '*') { svg.innerHTML = ''; statusEl.className = 'tool-status error'; statusEl.textContent = '無効な入力です'; return; }
    }
    const seq = '*' + text + '*';
    const narrow = 2, wide = 6, gap = 2, h = 90;
    let x = 12, rects = '';
    for (let ci = 0; ci < seq.length; ci++) {
      const p = PAT[seq[ci]];
      for (let i = 0; i < 9; i++) {
        const w = p[i] === 'w' ? wide : narrow;
        if (i % 2 === 0) rects += `<rect x="${x}" y="10" width="${w}" height="${h}"/>`;
        x += w;
      }
      x += gap;
    }
    const totalW = x + 12 - gap;
    svg.setAttribute('viewBox', `0 0 ${totalW} ${h + 40}`);
    svg.innerHTML = `<rect x="0" y="0" width="${totalW}" height="${h + 40}" fill="#fff"/>` +
      `<g fill="#111">${rects}</g>` +
      `<text x="${totalW / 2}" y="${h + 32}" text-anchor="middle" fill="#111" font-family="monospace" font-size="18">${esc(text)}</text>`;
  }

  inp.addEventListener('input', run);
  document.getElementById('bc-download').addEventListener('click', () => {
    if (!svg.innerHTML) return;
    const blob = new Blob([svg.outerHTML], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'barcode.svg'; a.click();
    URL.revokeObjectURL(url);
  });
  run();
})();
