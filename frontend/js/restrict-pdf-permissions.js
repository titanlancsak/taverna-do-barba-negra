/* Restringir permissões do PDF — bloqueia impressão/cópia/edição sem senha de abertura. qpdf-wasm. */
(function () {
  const file = document.getElementById('rpp-file');
  if (!file) return;
  const owner = document.getElementById('rpp-owner');
  const allowPrint = document.getElementById('rpp-print');
  const allowCopy = document.getElementById('rpp-copy');
  const allowModify = document.getElementById('rpp-modify');
  const run = document.getElementById('rpp-run');
  const status = document.getElementById('rpp-status');
  let baseName = 'document';

  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; run.disabled = !f; status.textContent = '';
    if (f) baseName = f.name.replace(/\.pdf$/i, '');
  });
  run.addEventListener('click', async () => {
    const f = file.files && file.files[0]; const own = owner.value;
    if (!f || !own) { status.textContent = ''; return; }
    status.textContent = '…'; run.classList.add('is-busy');
    try {
      const bytes = new Uint8Array(await f.arrayBuffer());
      const args = ['--encrypt', '', own, '256',
        '--print=' + (allowPrint.checked ? 'full' : 'none'),
        '--modify=' + (allowModify.checked ? 'all' : 'none'),
        '--extract=' + (allowCopy.checked ? 'y' : 'n'),
        '--', '/in.pdf', '/out.pdf'];
      const res = await runQpdf(args, { '/in.pdf': bytes }, '/out.pdf');
      if (!res.result) { status.textContent = res.err || '処理に失敗しました'; run.classList.remove('is-busy'); return; }
      const blob = new Blob([res.result], { type: 'application/pdf' });
      const u = URL.createObjectURL(blob); const a = document.createElement('a');
      a.href = u; a.download = baseName + '-restricted.pdf'; a.click(); URL.revokeObjectURL(u);
      status.textContent = '';
    } catch (e) { status.textContent = 'ライブラリを読み込めません'; }
    run.classList.remove('is-busy');
  });
})();
