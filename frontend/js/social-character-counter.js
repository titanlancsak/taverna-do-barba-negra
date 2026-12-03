/* Contador de caracteres social — limites por plataforma, ao vivo. Client-side. */
(function () {
  const input = document.getElementById('scc-in');
  if (!input) return;
  const summary = document.getElementById('scc-summary');
  const list = document.getElementById('scc-list');
  const PLATFORMS = [
    ['X / Twitter', 280], ['Instagram', 2200], ['LinkedIn', 3000], ['TikTok', 2200],
    ['YouTube', 5000], ['SEO', 160], ['SMS', 160],
  ];
  function render() {
    const s = input.value || '';
    const chars = [...s].length;
    const words = s.trim() ? s.trim().split(/\s+/).length : 0;
    summary.textContent = chars + ' / ' + words;
    list.innerHTML = '';
    PLATFORMS.forEach(([name, lim]) => {
      const row = document.createElement('div'); row.className = 'kv-row';
      const left = document.createElement('span'); left.className = 'kv-label'; left.textContent = name;
      const right = document.createElement('span'); right.className = 'kv-val ' + (chars > lim ? 'cc-bad' : 'cc-ok');
      right.textContent = chars + ' / ' + lim;
      row.appendChild(left); row.appendChild(right); list.appendChild(row);
    });
  }
  input.addEventListener('input', render); render();
})();
