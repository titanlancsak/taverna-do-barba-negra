/* Remover metadados do PDF — autor, software e XMP. Via pdf-lib. Client-side. */
(function () {
  const file = document.getElementById('rmp-file');
  if (!file) return;
  const run = document.getElementById('rmp-run');
  const status = document.getElementById('rmp-status');
  let baseName = 'document';

  file.addEventListener('change', () => {
    const f = file.files && file.files[0]; run.disabled = !f; status.textContent = '';
    if (f) baseName = f.name.replace(/\.pdf$/i, '');
  });
  run.addEventListener('click', async () => {
    const f = file.files && file.files[0];
    if (!f) return;
    if (typeof PDFLib === 'undefined') { status.textContent = 'ライブラリを読み込めません'; return; }
    status.textContent = '…'; run.classList.add('is-busy');
    try {
      const bytes = new Uint8Array(await f.arrayBuffer());
      const doc = await PDFLib.PDFDocument.load(bytes, { updateMetadata: false });
      doc.setTitle(''); doc.setAuthor(''); doc.setSubject(''); doc.setKeywords([]);
      doc.setProducer(''); doc.setCreator('');
      try { doc.setCreationDate(new Date(0)); doc.setModificationDate(new Date(0)); } catch (e) {}
      try { doc.catalog.delete(PDFLib.PDFName.of('Metadata')); } catch (e) {}
      const out = await doc.save({ updateMetadata: false });
      const blob = new Blob([out], { type: 'application/pdf' });
      const u = URL.createObjectURL(blob); const a = document.createElement('a');
      a.href = u; a.download = baseName + '-clean.pdf'; a.click(); URL.revokeObjectURL(u);
      status.textContent = '';
    } catch (e) { status.textContent = '処理に失敗しました'; }
    run.classList.remove('is-busy');
  });
})();
