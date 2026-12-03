/* Textura de ruído — grão monocromático exportado como PNG. */
(function () {
  const canvas = document.getElementById('nt-canvas');
  if (!canvas) return;
  const dl = document.getElementById('nt-download');
  const bg = document.getElementById('nt-bg');
  const amt = document.getElementById('nt-amount');
  const amtVal = document.getElementById('nt-amount-val');
  const wEl = document.getElementById('nt-w');
  const hEl = document.getElementById('nt-h');
  const ctx = canvas.getContext('2d');

  function hex(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  function render() {
    const w = Math.max(1, parseInt(wEl.value, 10) || 600);
    const h = Math.max(1, parseInt(hEl.value, 10) || 400);
    const a = (parseInt(amt.value, 10) || 0);
    amtVal.textContent = a + '%';
    const scale = a * 2.55;
    canvas.width = w; canvas.height = h;
    const [br, bgc, bb] = hex(bg.value);
    const d = ctx.createImageData(w, h), p = d.data;
    for (let i = 0; i < p.length; i += 4) {
      const n = (Math.random() - 0.5) * scale;
      p[i] = br + n; p[i + 1] = bgc + n; p[i + 2] = bb + n; p[i + 3] = 255;
    }
    ctx.putImageData(d, 0, 0);
    dl.disabled = false;
  }
  [bg, amt, wEl, hEl].forEach((e) => e.addEventListener('input', render));
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'noise.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
  render();
})();
