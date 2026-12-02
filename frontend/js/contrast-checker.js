/* Verificador de contraste WCAG — razão + aprovações AA/AAA ao vivo. */
(function () {
  const fg = document.getElementById('ct-fg');
  if (!fg) return;

  const bg = document.getElementById('ct-bg');
  const ratioEl = document.getElementById('ct-ratio');
  const preview = document.getElementById('ct-preview');
  const results = document.getElementById('ct-results');

  function lum(hex) {
    hex = hex.replace('#', '');
    const ch = [0, 2, 4].map((i) => {
      const v = parseInt(hex.slice(i, i + 2), 16) / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
  }

  function build() {
    const l1 = lum(fg.value), l2 = lum(bg.value);
    const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    ratioEl.textContent = ratio.toFixed(2) + ' : 1';
    preview.style.color = fg.value;
    preview.style.background = bg.value;
    const badge = (ok) => `<span class="ct-badge ${ok ? 'pass' : 'fail'}">${ok ? '✓' : '✗'}</span>`;
    results.innerHTML =
      `<div class="ct-line"><span>通常テキスト</span>AA ${badge(ratio >= 4.5)} AAA ${badge(ratio >= 7)}</div>` +
      `<div class="ct-line"><span>大きなテキスト</span>AA ${badge(ratio >= 3)} AAA ${badge(ratio >= 4.5)}</div>`;
  }

  [fg, bg].forEach((el) => el.addEventListener('input', build));
  build();
})();
