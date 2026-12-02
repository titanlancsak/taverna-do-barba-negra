/* Inspetor de SVG — viewBox, dimensões, elementos e relatório de segurança. Client-side. */
(function () {
  const inp = document.getElementById('si-input');
  if (!inp) return;
  const out = document.getElementById('si-out');
  const statusEl = document.getElementById('si-status');

  function row(label, val, cls) {
    return `<div class="kv-row"><span class="kv-label">${label}</span><span class="kv-val ${cls || ''}">${val}</span></div>`;
  }

  function run() {
    statusEl.className = 'tool-status'; statusEl.textContent = '';
    const svg = inp.value.trim();
    if (!svg) { out.innerHTML = ''; return; }
    const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
    if (doc.querySelector('parsererror') || doc.documentElement.tagName.toLowerCase() !== 'svg') {
      out.innerHTML = ''; statusEl.className = 'tool-status error'; statusEl.textContent = 'SVGを解析できません'; return;
    }
    const root = doc.documentElement;
    const all = root.querySelectorAll('*');
    const counts = {};
    all.forEach((e) => { const t = e.tagName.toLowerCase(); counts[t] = (counts[t] || 0) + 1; });
    const scripts = doc.querySelectorAll('script').length;
    const events = [...all].filter((e) => [...e.attributes].some((a) => /^on/i.test(a.name))).length;
    const ext = [...all].filter((e) => {
      const href = e.getAttribute('href') || e.getAttribute('xlink:href') || '';
      return /^https?:/i.test(href);
    }).length;
    const safe = scripts === 0 && events === 0 && ext === 0;
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 8);

    let html = row('viewBox', root.getAttribute('viewBox') || '—');
    html += row('width × height', `${root.getAttribute('width') || '—'} × ${root.getAttribute('height') || '—'}`);
    html += row('要素数', String(all.length));
    html += top.map(([t, c]) => row(`&lt;${t}&gt;`, String(c))).join('');
    html += row('&lt;script&gt;', String(scripts), scripts ? 'cc-bad' : 'cc-ok');
    html += row('on* 属性', String(events), events ? 'cc-bad' : 'cc-ok');
    html += row('外部参照', String(ext), ext ? 'cc-bad' : 'cc-ok');
    html += row('安全性', safe ? '✓' : '✗', safe ? 'cc-ok' : 'cc-bad');
    out.innerHTML = html;
  }
  inp.addEventListener('input', run);
  run();
})();
