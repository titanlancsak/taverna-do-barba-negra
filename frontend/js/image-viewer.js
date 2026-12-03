/* Visualizador de imagem — zoom, pan e giro. Client-side. */
(function () {
  const file = document.getElementById('vw-file');
  if (!file) return;
  const stage = document.getElementById('vw-stage');
  const el = document.getElementById('vw-img');
  let scale = 1, tx = 0, ty = 0, rot = 0, drag = null;

  function apply() { el.style.transform = `translate(${tx}px,${ty}px) scale(${scale}) rotate(${rot}deg)`; }
  function reset() { scale = 1; tx = 0; ty = 0; rot = 0; apply(); }
  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; if (!f) return;
    if (el.src) URL.revokeObjectURL(el.src);
    el.src = URL.createObjectURL(f); reset();
  });
  document.getElementById('vw-in').addEventListener('click', () => { scale = Math.min(10, scale * 1.25); apply(); });
  document.getElementById('vw-out').addEventListener('click', () => { scale = Math.max(0.1, scale / 1.25); apply(); });
  document.getElementById('vw-rot').addEventListener('click', () => { rot = (rot + 90) % 360; apply(); });
  document.getElementById('vw-reset').addEventListener('click', reset);
  stage.addEventListener('wheel', (e) => { e.preventDefault(); scale = Math.min(10, Math.max(0.1, scale * (e.deltaY < 0 ? 1.1 : 0.9))); apply(); }, { passive: false });
  stage.addEventListener('pointerdown', (e) => { drag = { x: e.clientX - tx, y: e.clientY - ty }; });
  window.addEventListener('pointermove', (e) => { if (!drag) return; tx = e.clientX - drag.x; ty = e.clientY - drag.y; apply(); });
  window.addEventListener('pointerup', () => { drag = null; });
})();
