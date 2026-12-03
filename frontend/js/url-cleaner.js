/* URL cleaner — remove utm_*, fbclid, gclid e outros rastreadores. Client-side. */
(function () {
  const input = document.getElementById('uc-in');
  if (!input) return;
  const out = document.getElementById('uc-out');
  const removed = document.getElementById('uc-removed');
  const copy = document.getElementById('uc-copy');
  const status = document.getElementById('uc-status');
  const EXACT = new Set(['fbclid', 'gclid', 'gclsrc', 'dclid', 'msclkid', 'mc_eid', 'mc_cid', 'igshid', 'igsh', 'yclid', 'wickedid', 'twclid', 'ttclid', 'vero_id', 'si', 'ref', 'ref_src', 'ref_url', 'spm', '_hsenc', '_hsmi', 'oly_anon_id', 'oly_enc_id']);
  function isTracker(k) { const low = k.toLowerCase(); return low.startsWith('utm_') || low.startsWith('vero_') || low.startsWith('pk_') || low.startsWith('mtm_') || low.startsWith('_hs') || EXACT.has(low); }

  function render() {
    const raw = (input.value || '').trim();
    removed.innerHTML = '';
    if (!raw) { out.value = ''; return; }
    let u;
    try { u = new URL(raw); } catch (e) { out.value = raw; status.textContent = ''; return; }
    const gone = [];
    [...u.searchParams.keys()].forEach((k) => { if (isTracker(k)) { gone.push(k); u.searchParams.delete(k); } });
    out.value = u.toString().replace(/\?$/, '');
    gone.forEach((k) => { const s = document.createElement('span'); s.className = 'uc-tag'; s.textContent = k; removed.appendChild(s); });
  }
  input.addEventListener('input', render);
  copy.addEventListener('click', () => navigator.clipboard.writeText(out.value || '').then(() => { status.textContent = 'コピーしました'; }));
  render();
})();
