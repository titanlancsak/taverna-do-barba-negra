/* UTM link builder — URLs de campanha com utm_*. Client-side. */
(function () {
  const url = document.getElementById('utm-url');
  if (!url) return;
  const fields = {
    utm_source: document.getElementById('utm-source'),
    utm_medium: document.getElementById('utm-medium'),
    utm_campaign: document.getElementById('utm-campaign'),
    utm_term: document.getElementById('utm-term'),
    utm_content: document.getElementById('utm-content'),
  };
  const out = document.getElementById('utm-out');
  const copy = document.getElementById('utm-copy');
  const status = document.getElementById('utm-status');

  function render() {
    let base = (url.value || '').trim();
    if (!base) { out.value = ''; return; }
    const params = [];
    Object.keys(fields).forEach((k) => {
      const v = fields[k].value.trim();
      if (v) params.push(encodeURIComponent(k) + '=' + encodeURIComponent(v));
    });
    if (!params.length) { out.value = base; return; }
    const sep = base.indexOf('?') >= 0 ? '&' : '?';
    out.value = base + sep + params.join('&');
  }
  [url, ...Object.values(fields)].forEach((e) => e.addEventListener('input', render));
  copy.addEventListener('click', () => navigator.clipboard.writeText(out.value || '').then(() => { status.textContent = 'コピーしました'; }));
  render();
})();
