/* Mockup de celular — screenshot num frame moderno. Canvas. */
(function () {
  const file = document.getElementById('pm-file');
  if (!file) return;
  const canvas = document.getElementById('pm-canvas');
  const dl = document.getElementById('pm-download');
  const ctx = canvas.getContext('2d');
  let img = null;

  function render() {
    if (!img) return;
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const bezel = Math.round(Math.min(iw, ih) * 0.045) + 6;
    const outR = bezel * 2.2, inR = bezel * 1.4;
    const W = canvas.width = iw + bezel * 2;
    const H = canvas.height = ih + bezel * 2;
    ctx.clearRect(0, 0, W, H);
    // corpo
    ctx.fillStyle = '#0d0d12';
    ctx.beginPath(); ctx.roundRect(0, 0, W, H, outR); ctx.fill();
    // tela
    ctx.save();
    ctx.beginPath(); ctx.roundRect(bezel, bezel, iw, ih, inR); ctx.clip();
    ctx.drawImage(img, bezel, bezel);
    ctx.restore();
    // notch
    const nw = iw * 0.34, nh = bezel * 1.1;
    ctx.fillStyle = '#0d0d12';
    ctx.beginPath(); ctx.roundRect(bezel + (iw - nw) / 2, bezel, nw, nh, nh / 2); ctx.fill();
    dl.disabled = false;
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); img = new Image();
    img.onload = () => { URL.revokeObjectURL(u); render(); }; img.src = u;
  });
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'phone-mockup.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
})();
