/* Comparar duas imagens — slider ou diferença. Canvas, client-side. */
(function () {
  const fa = document.getElementById('cmp-a');
  if (!fa) return;
  const fb = document.getElementById('cmp-b');
  const canvas = document.getElementById('cmp-canvas');
  const mode = document.getElementById('cmp-mode');
  const pos = document.getElementById('cmp-pos');
  const ctx = canvas.getContext('2d');
  let a = null, b = null;

  function load(input, set) {
    const f = input.files && input.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); const im = new Image();
    im.onload = () => { URL.revokeObjectURL(u); set(im); render(); }; im.src = u;
  }
  function render() {
    if (!a) return;
    const W = canvas.width = a.naturalWidth, H = canvas.height = a.naturalHeight;
    if (mode.value === 'diff' && b) {
      ctx.drawImage(a, 0, 0);
      const da = ctx.getImageData(0, 0, W, H);
      ctx.drawImage(b, 0, 0, W, H);
      const db = ctx.getImageData(0, 0, W, H);
      const pa = da.data, pb = db.data;
      for (let i = 0; i < pa.length; i += 4) {
        pa[i] = Math.abs(pa[i] - pb[i]); pa[i + 1] = Math.abs(pa[i + 1] - pb[i + 1]); pa[i + 2] = Math.abs(pa[i + 2] - pb[i + 2]); pa[i + 3] = 255;
      }
      ctx.putImageData(da, 0, 0);
      return;
    }
    ctx.drawImage(a, 0, 0);
    if (b) {
      const x = (parseInt(pos.value, 10) || 50) / 100 * W;
      ctx.save(); ctx.beginPath(); ctx.rect(x, 0, W - x, H); ctx.clip();
      ctx.drawImage(b, 0, 0, W, H); ctx.restore();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = Math.max(1, W / 300);
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
  }
  fa.addEventListener('change', () => load(fa, (im) => a = im));
  fb.addEventListener('change', () => load(fb, (im) => b = im));
  mode.addEventListener('change', render);
  pos.addEventListener('input', render);
})();
