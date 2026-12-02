/* Conversor px ⇄ rem ⇄ em. Client-side, bidirecional. */
(function () {
  const px = document.getElementById('pr-px');
  if (!px) return;
  const rem = document.getElementById('pr-rem');
  const root = document.getElementById('pr-root');
  const out = document.getElementById('pr-out');

  function r() { return parseFloat(root.value) || 16; }
  function show(pxv, remv) {
    out.value = `${+pxv.toFixed(4)}px  =  ${+remv.toFixed(4)}rem  =  ${+remv.toFixed(4)}em`;
  }
  function fromPx() {
    const v = parseFloat(px.value);
    if (isNaN(v)) { out.value = ''; return; }
    rem.value = String(+(v / r()).toFixed(4));
    show(v, v / r());
  }
  function fromRem() {
    const v = parseFloat(rem.value);
    if (isNaN(v)) { out.value = ''; return; }
    px.value = String(+(v * r()).toFixed(4));
    show(v * r(), v);
  }
  px.addEventListener('input', fromPx);
  rem.addEventListener('input', fromRem);
  root.addEventListener('input', fromPx);
  fromPx();
})();
