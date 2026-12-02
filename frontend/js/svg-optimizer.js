/* Otimizador de SVG — remove comentários, metadados de editor e espaços. Client-side. */
(function () {
  const inp = document.getElementById('so-input');
  if (!inp) return;
  const out = document.getElementById('so-output');
  const stat = document.getElementById('so-stat');
  const statusEl = document.getElementById('so-status');

  function minify(svg) {
    return svg
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<\?xml[\s\S]*?\?>/g, '')
      .replace(/<!DOCTYPE[^>]*>/gi, '')
      .replace(/<metadata[\s\S]*?<\/metadata>/gi, '')
      .replace(/<(sodipodi|inkscape):[\s\S]*?(\/>|<\/(sodipodi|inkscape):[^>]*>)/gi, '')
      .replace(/\s(?:inkscape|sodipodi):[\w-]+="[^"]*"/g, '')
      .replace(/\sxmlns:(?:inkscape|sodipodi|dc|cc|rdf)="[^"]*"/g, '')
      .replace(/>\s+</g, '><')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  function run() {
    statusEl.className = 'tool-status'; statusEl.textContent = '';
    const svg = inp.value;
    if (!svg.trim()) { out.value = ''; stat.textContent = ''; return; }
    const before = new Blob([svg]).size;
    const min = minify(svg);
    out.value = min;
    const after = new Blob([min]).size;
    const saved = before ? Math.round((1 - after / before) * 100) : 0;
    stat.textContent = `${before} → ${after} bytes (−${saved}%)`;
  }
  inp.addEventListener('input', run);
  document.getElementById('so-copy').addEventListener('click', () => {
    navigator.clipboard.writeText(out.value).then(() => {
      statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました';
    });
  });
  run();
})();
