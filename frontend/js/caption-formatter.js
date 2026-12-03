/* Formatador de legenda — quebras seguras no IG + hashtags organizadas. */
(function () {
  const input = document.getElementById('cf-in');
  if (!input) return;
  const out = document.getElementById('cf-out');
  const keepBlank = document.getElementById('cf-keepblank');
  const moveTags = document.getElementById('cf-movetags');
  const copy = document.getElementById('cf-copy');
  const status = document.getElementById('cf-status');
  const INVIS = '⁣';

  function render() {
    let text = input.value || '';
    let tags = [];
    if (moveTags.checked) {
      const seen = {};
      text = text.replace(/#[\p{L}\p{N}_]+/gu, (m) => {
        const key = m.toLowerCase();
        if (!seen[key]) { seen[key] = 1; tags.push(m); }
        return '';
      });
    }
    let lines = text.split('\n').map((ln) => ln.replace(/[ \t]+$/g, ''));
    // colapsa 3+ linhas em branco em 1
    const collapsed = [];
    let blanks = 0;
    for (const ln of lines) {
      if (ln.trim() === '') { blanks++; if (blanks <= 1) collapsed.push(''); }
      else { blanks = 0; collapsed.push(ln); }
    }
    let body = collapsed.join('\n').replace(/\n+$/,'');
    if (tags.length) body += '\n\n' + tags.join(' ');
    if (keepBlank.checked) body = body.split('\n').map((ln) => (ln.trim() === '' ? INVIS : ln)).join('\n');
    out.value = body;
  }
  [input, keepBlank, moveTags].forEach((e) => e.addEventListener('input', render));
  copy.addEventListener('click', () => navigator.clipboard.writeText(out.value || '').then(() => { status.textContent = 'コピーしました'; }));
  render();
})();
