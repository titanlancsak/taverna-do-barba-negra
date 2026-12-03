/* Formatador de hashtags — vira palavras em #CamelCase únicas. Client-side. */
(function () {
  const input = document.getElementById('hf-in');
  if (!input) return;
  const out = document.getElementById('hf-out');
  const copy = document.getElementById('hf-copy');
  const status = document.getElementById('hf-status');

  function camel(phrase) {
    const parts = phrase.trim().replace(/^#+/, '').split(/[\s_\-]+/).filter(Boolean);
    return parts.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join('');
  }
  function render() {
    const raw = (input.value || '').split(/[\n,]+/).map((s) => s.trim()).filter(Boolean);
    const seen = {}; const tags = [];
    raw.forEach((p) => {
      const t = '#' + camel(p);
      if (t.length > 1 && !seen[t.toLowerCase()]) { seen[t.toLowerCase()] = 1; tags.push(t); }
    });
    out.value = tags.join(' ');
  }
  input.addEventListener('input', render);
  copy.addEventListener('click', () => navigator.clipboard.writeText(out.value || '').then(() => { status.textContent = 'コピーしました'; }));
  render();
})();
