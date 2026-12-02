/* Texto → arquivo para download. Client-side. */
(function () {
  const inp = document.getElementById('tf-input');
  if (!inp) return;

  const nameEl = document.getElementById('tf-name');
  const dl = document.getElementById('tf-download');

  dl.addEventListener('click', () => {
    const blob = new Blob([inp.value], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = nameEl.value.trim() || 'file.txt';
    a.click();
    URL.revokeObjectURL(url);
  });
})();
