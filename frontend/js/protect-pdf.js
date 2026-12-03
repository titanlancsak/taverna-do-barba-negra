/* Proteger PDF — criptografa com senha (AES-256) via qpdf-wasm. Client-side. */
(function () {
  const file = document.getElementById('ppdf-file');
  if (!file) return;
  const pass = document.getElementById('ppdf-pass');
  const run = document.getElementById('ppdf-run');
  const status = document.getElementById('ppdf-status');
  let baseName = 'document';

  file.addEventListener('change', () => {
    const f = file.files && file.files[0];
    run.disabled = !f; status.textContent = '';
    if (f) baseName = f.name.replace(/\.pdf$/i, '');
  });
  run.addEventListener('click', async () => {
    const f = file.files && file.files[0]; const p = pass.value;
    if (!f || !p) { status.textContent = ''; return; }
    status.textContent = '…'; run.classList.add('is-busy');
    try {
      const bytes = new Uint8Array(await f.arrayBuffer());
      const res = await runQpdf(['--encrypt', p, p, '256', '--', '/in.pdf', '/out.pdf'], { '/in.pdf': bytes }, '/out.pdf');
      if (!res.result) { status.textContent = res.err || '処理に失敗しました'; run.classList.remove('is-busy'); return; }
      const blob = new Blob([res.result], { type: 'application/pdf' });
      const u = URL.createObjectURL(blob); const a = document.createElement('a');
      a.href = u; a.download = baseName + '-protected.pdf'; a.click(); URL.revokeObjectURL(u);
      status.textContent = '';
    } catch (e) { status.textContent = 'ライブラリを読み込めません'; }
    run.classList.remove('is-busy');
  });
})();
