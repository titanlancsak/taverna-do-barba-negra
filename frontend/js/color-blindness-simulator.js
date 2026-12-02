/* Simulador de daltonismo — aplica matrizes de CVD a uma imagem. Client-side. */
(function () {
  const file = document.getElementById('cbs-file');
  if (!file) return;
  const type = document.getElementById('cbs-type');
  const canvas = document.getElementById('cbs-canvas');
  const statusEl = document.getElementById('cbs-status');
  const base = document.createElement('canvas');
  let imgData = null;

  const M = {
    normal: [1, 0, 0, 0, 1, 0, 0, 0, 1],
    protanopia: [0.567, 0.433, 0, 0.558, 0.442, 0, 0, 0.242, 0.758],
    deuteranopia: [0.625, 0.375, 0, 0.7, 0.3, 0, 0, 0.3, 0.7],
    tritanopia: [0.95, 0.05, 0, 0, 0.433, 0.567, 0, 0.475, 0.525],
    achromatopsia: [0.299, 0.587, 0.114, 0.299, 0.587, 0.114, 0.299, 0.587, 0.114],
  };

  function clamp(v) { return v < 0 ? 0 : v > 255 ? 255 : v; }

  file.addEventListener('change', () => {
    const f = file.files && file.files[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => {
      const W = Math.min(600, img.width), H = Math.round(img.height * W / img.width);
      base.width = W; base.height = H;
      const bctx = base.getContext('2d');
      bctx.drawImage(img, 0, 0, W, H);
      imgData = bctx.getImageData(0, 0, W, H);
      URL.revokeObjectURL(url);
      statusEl.className = 'tool-status'; statusEl.textContent = f.name;
      apply();
    };
    img.onerror = () => { statusEl.className = 'tool-status error'; statusEl.textContent = '画像を読み込めません'; };
    img.src = url;
  });

  function apply() {
    if (!imgData) return;
    const m = M[type.value] || M.normal;
    const W = imgData.width, H = imgData.height, src = imgData.data;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    const outD = ctx.createImageData(W, H), o = outD.data;
    for (let i = 0; i < src.length; i += 4) {
      const r = src[i], g = src[i + 1], b = src[i + 2];
      o[i] = clamp(m[0] * r + m[1] * g + m[2] * b);
      o[i + 1] = clamp(m[3] * r + m[4] * g + m[5] * b);
      o[i + 2] = clamp(m[6] * r + m[7] * g + m[8] * b);
      o[i + 3] = src[i + 3];
    }
    ctx.putImageData(outD, 0, 0);
  }
  type.addEventListener('change', apply);
})();
