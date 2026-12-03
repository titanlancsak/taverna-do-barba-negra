/* Desbloquear PDF — remove a senha via qpdf-wasm. Client-side. */
(function () {
  const file = document.getElementById('updf-file');
  if (!file) return;
  const pass = document.getElementById('updf-pass');
  const run = document.getElementById('updf-run');
  const status = document.getElementById('updf-status');
  let baseName = 'document';

  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; run.disabled = !f; status.textContent = '';
    if (f) baseName = f.name.replace(/\.pdf$/i, '');
  });
  run.addEventListener('click', async () => {
    const f = file.files && file.files[0];
    if (!f) return;
    status.textContent = '…'; run.classList.add('is-busy');
    try {
      const bytes = new Uint8Array(await f.arrayBuffer());
      const res = await runQpdf(['--password=' + (pass.value || ''), '--decrypt', '/in.pdf', '/out.pdf'], { '/in.pdf': bytes }, '/out.pdf');
      if (!res.result) { status.textContent = res.err || '処理に失敗しました（パスワードを確認）'; run.classList.remove('is-busy'); return; }
      const blob = new Blob([res.result], { type: 'application/pdf' });
      const u = URL.createObjectURL(blob); const a = document.createElement('a');
      a.href = u; a.download = baseName + '-unlocked.pdf'; a.click(); URL.revokeObjectURL(u);
      status.textContent = '';
    } catch (e) { status.textContent = 'ライブラリを読み込めません'; }
    run.classList.remove('is-busy');
  });
})();
