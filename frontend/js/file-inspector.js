/* File inspector — tipo, assinatura, metadados e hex de qualquer arquivo. */
(function () {
  const file = document.getElementById('fi-file');
  if (!file) return;
  const info = document.getElementById('fi-info');
  const hex = document.getElementById('fi-hex');

  const SIGS = [
    [[0x89, 0x50, 0x4E, 0x47], 'PNG'], [[0xFF, 0xD8, 0xFF], 'JPEG'], [[0x47, 0x49, 0x46, 0x38], 'GIF'],
    [[0x25, 0x50, 0x44, 0x46], 'PDF'], [[0x50, 0x4B, 0x03, 0x04], 'ZIP / OOXML'], [[0x52, 0x61, 0x72, 0x21], 'RAR'],
    [[0x1F, 0x8B], 'GZIP'], [[0x42, 0x4D], 'BMP'], [[0x49, 0x44, 0x33], 'MP3 (ID3)'], [[0x4F, 0x67, 0x67, 0x53], 'OGG'],
    [[0x66, 0x4C, 0x61, 0x43], 'FLAC'], [[0x00, 0x00, 0x01, 0x00], 'ICO'], [[0x38, 0x42, 0x50, 0x53], 'PSD'],
    [[0x7F, 0x45, 0x4C, 0x46], 'ELF'], [[0x25, 0x21], 'PostScript'],
  ];
  function detect(bytes) {
    for (const [sig, name] of SIGS) { if (sig.every((b, i) => bytes[i] === b)) return name; }
    if (bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46) return 'RIFF (WAV/AVI/WebP)';
    return '不明';
  }
  function fmtSize(n) { return n < 1024 ? n + ' B' : n < 1048576 ? (n / 1024).toFixed(1) + ' KB' : (n / 1048576).toFixed(2) + ' MB'; }
  function row(l, v) { return '<div class="kv-row"><span class="kv-label">' + l + '</span><span class="kv-val">' + v + '</span></div>'; }
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  file.addEventListener('change', async () => {
    const f = file.files && file.files[0]; if (!f) return;
    const buf = new Uint8Array(await f.arrayBuffer());
    const sig = detect(buf);
    info.innerHTML = row('名前', esc(f.name)) + row('サイズ', fmtSize(f.size)) +
      row('MIMEタイプ', esc(f.type || '—')) + row('シグネチャ', sig) +
      row('更新日時', new Date(f.lastModified).toLocaleString());
    const n = Math.min(256, buf.length);
    let dump = '';
    for (let i = 0; i < n; i += 16) {
      const off = i.toString(16).padStart(8, '0');
      let h = '', a = '';
      for (let j = 0; j < 16; j++) {
        if (i + j < n) { const b = buf[i + j]; h += b.toString(16).padStart(2, '0') + ' '; a += (b >= 32 && b < 127) ? String.fromCharCode(b) : '.'; }
        else h += '   ';
      }
      dump += off + '  ' + h + ' ' + esc(a) + '\n';
    }
    hex.textContent = dump;
  });
})();
