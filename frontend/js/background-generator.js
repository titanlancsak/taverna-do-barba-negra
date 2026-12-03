/* Gerador de fundo — gradiente linear/radial exportado como PNG. */
(function () {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const dl = document.getElementById('bg-download');
  const type = document.getElementById('bg-type');
  const c1 = document.getElementById('bg-c1');
  const c2 = document.getElementById('bg-c2');
  const ang = document.getElementById('bg-angle');
  const angVal = document.getElementById('bg-angle-val');
  const wEl = document.getElementById('bg-w');
  const hEl = document.getElementById('bg-h');
  const ctx = canvas.getContext('2d');

  function render() {
    const w = Math.max(1, parseInt(wEl.value, 10) || 1920);
    const h = Math.max(1, parseInt(hEl.value, 10) || 1080);
    canvas.width = w; canvas.height = h;
    let g;
    if (type.value === 'radial') {
      g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h) / 2);
    } else {
      const a = (parseInt(ang.value, 10) || 0) * Math.PI / 180;
      const cx = w / 2, cy = h / 2, dx = Math.cos(a) * w / 2, dy = Math.sin(a) * h / 2;
      g = ctx.createLinearGradient(cx - dx, cy - dy, cx + dx, cy + dy);
    }
    angVal.textContent = (parseInt(ang.value, 10) || 0) + '°';
    g.addColorStop(0, c1.value); g.addColorStop(1, c2.value);
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    dl.disabled = false;
  }
  [type, c1, c2, ang, wEl, hEl].forEach((e) => e.addEventListener('input', render));
  type.addEventListener('change', render);
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'background.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
  render();
})();
