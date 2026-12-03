/* Dimensões da imagem — largura, altura, proporção, megapixels, tamanho. */
(function () {
  const file = document.getElementById('dm-file');
  if (!file) return;
  const list = document.getElementById('dm-list');

  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function fmtSize(n) { return n < 1024 ? n + ' B' : n < 1048576 ? (n / 1024).toFixed(1) + ' KB' : (n / 1048576).toFixed(2) + ' MB'; }
  function row(label, value) {
    return '<div class="kv-row"><span class="kv-label">' + label + '</span><span class="kv-val">' + value + '</span></div>';
  }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    const u = URL.createObjectURL(f); const img = new Image();
    img.onload = () => {
      const w = img.naturalWidth, h = img.naturalHeight;
      const g = gcd(w, h) || 1;
      const mp = (w * h / 1e6).toFixed(2);
      list.innerHTML = row('幅', w + ' px') + row('高さ', h + ' px') +
        row('比率', (w / g) + ':' + (h / g)) + row('メガピクセル', mp + ' MP') +
        row('サイズ', fmtSize(f.size));
      URL.revokeObjectURL(u);
    };
    img.src = u;
  });
})();
