/* Trocar senha do PDF — reabre com a antiga e recifra com a nova. qpdf-wasm. */
(function () {
  const file = document.getElementById('cpw-file');
  if (!file) return;
  const oldp = document.getElementById('cpw-old');
  const newp = document.getElementById('cpw-new');
  const run = document.getElementById('cpw-run');
  const status = document.getElementById('cpw-status');
  let baseName = 'document';

  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; run.disabled = !f; status.textContent = '';
    if (f) baseName = f.name.replace(/\.pdf$/i, '');
  });
  run.addEventListener('click', async () => {
    const f = file.files && file.files[0]; const np = newp.value;
    if (!f || !np) { status.textContent = ''; return; }
    status.textContent = '…'; run.classList.add('is-busy');
    try {
      const bytes = new Uint8Array(await f.arrayBuffer());
      const res = await runQpdf(['--password=' + (oldp.value || ''), '--encrypt', np, np, '256', '--', '/in.pdf', '/out.pdf'], { '/in.pdf': bytes }, '/out.pdf');
      if (!res.result) { status.textContent = res.err || '処理に失敗しました（パスワードを確認）'; run.classList.remove('is-busy'); return; }
      const blob = new Blob([res.result], { type: 'application/pdf' });
      const u = URL.createObjectURL(blob); const a = document.createElement('a');
      a.href = u; a.download = baseName + '-newpass.pdf'; a.click(); URL.revokeObjectURL(u);
      status.textContent = '';
    } catch (e) { status.textContent = 'ライブラリを読み込めません'; }
    run.classList.remove('is-busy');
  });
})();
