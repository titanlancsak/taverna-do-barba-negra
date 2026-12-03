/* Thread splitter — divide texto longo em posts numerados. Client-side. */
(function () {
  const input = document.getElementById('ts-in');
  if (!input) return;
  const out = document.getElementById('ts-out');
  const limitEl = document.getElementById('ts-limit');
  const status = document.getElementById('ts-status');
  const copyAll = document.getElementById('ts-copyall');

  function split(text, limit) {
    const words = text.trim().split(/\s+/).filter(Boolean);
    // 1ª passada: sem numeração, para estimar o total
    function pack(suffixLen) {
      const chunks = []; let cur = '';
      for (const w of words) {
        const add = (cur ? ' ' : '') + w;
        if (cur.length + add.length + suffixLen > limit && cur) { chunks.push(cur); cur = w; }
        else cur += add;
      }
      if (cur) chunks.push(cur);
      return chunks;
    }
    let n = pack(0).length;
    let suffixLen = (' (' + n + '/' + n + ')').length;
    let chunks = pack(suffixLen);
    const total = chunks.length;
    return chunks.map((c, i) => c + ' (' + (i + 1) + '/' + total + ')');
  }
  function render() {
    const text = input.value || '';
    const limit = Math.max(50, parseInt(limitEl.value, 10) || 280);
    out.innerHTML = '';
    if (!text.trim()) { status.textContent = ''; copyAll.disabled = true; return; }
    const posts = split(text, limit);
    posts.forEach((p) => {
      const row = document.createElement('div'); row.className = 'ts-post';
      const t = document.createElement('div'); t.className = 'ts-text'; t.textContent = p;
      const meta = document.createElement('div'); meta.className = 'ts-meta'; meta.textContent = [...p].length + ' / ' + limit;
      const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'btn-ghost'; btn.textContent = 'コピー';
      btn.addEventListener('click', () => navigator.clipboard.writeText(p).then(() => { status.textContent = 'コピーしました'; }));
      row.appendChild(t); row.appendChild(meta); row.appendChild(btn); out.appendChild(row);
    });
    status.textContent = posts.length + '';
    copyAll.disabled = false;
    copyAll._posts = posts;
  }
  input.addEventListener('input', render);
  limitEl.addEventListener('input', render);
  copyAll.addEventListener('click', () => {
    navigator.clipboard.writeText((copyAll._posts || []).join('\n\n')).then(() => { status.textContent = 'コピーしました'; });
  });
  render();
})();
