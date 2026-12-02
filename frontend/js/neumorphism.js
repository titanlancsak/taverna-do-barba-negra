/* Gerador de neumorfismo — sombra clara + escura. Client-side. */
(function () {
  const dist = document.getElementById('nm-dist');
  if (!dist) return;
  const blur = document.getElementById('nm-blur');
  const intensity = document.getElementById('nm-intensity');
  const color = document.getElementById('nm-color');
  const preview = document.getElementById('nm-preview');
  const wrap = document.getElementById('nm-wrap');
  const css = document.getElementById('nm-css');
  const statusEl = document.getElementById('nm-status');

  function adjust(hex, amt) { // amt em -1..1 (positivo = mais claro)
    const r = [0, 2, 4].map((i) => parseInt(hex.replace('#', '').slice(i, i + 2), 16));
    const t = amt > 0 ? 255 : 0, f = Math.abs(amt);
    return '#' + r.map((v) => Math.round(v + (t - v) * f).toString(16).padStart(2, '0')).join('');
  }

  function build() {
    const d = parseInt(dist.value, 10), b = parseInt(blur.value, 10), it = parseInt(intensity.value, 10) / 100;
    const bg = color.value;
    const val = `${d}px ${d}px ${b}px ${adjust(bg, -it)}, -${d}px -${d}px ${b}px ${adjust(bg, it)}`;
    preview.style.background = bg;
    preview.style.boxShadow = val;
    if (wrap) wrap.style.background = bg;
    css.value = `background: ${bg};\nbox-shadow: ${val};\nborder-radius: 24px;`;
    [['nm-dist', 'px'], ['nm-blur', 'px'], ['nm-intensity', '%']]
      .forEach(([id, u]) => { const v = document.getElementById(id + '-val'); if (v) v.textContent = document.getElementById(id).value + u; });
  }

  [dist, blur, intensity, color].forEach((el) => el.addEventListener('input', build));
  document.getElementById('nm-copy').addEventListener('click', () => {
    navigator.clipboard.writeText(css.value).then(() => { statusEl.className = 'tool-status'; statusEl.textContent = 'コピーしました'; });
  });
  build();
})();
