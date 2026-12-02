/* Detector de tipo de arquivo por "magic numbers". Client-side. */
(function () {
  const file = document.getElementById('ft-file');
  if (!file) return;

  const typeEl = document.getElementById('ft-type');
  const bytesEl = document.getElementById('ft-bytes');
  const mimeEl = document.getElementById('ft-mime');

  const SIGS = [
    ['89504E47', 'PNG image'],
    ['FFD8FF', 'JPEG image'],
    ['474946', 'GIF image'],
    ['25504446', 'PDF document'],
    ['504B0304', 'ZIP (or docx/xlsx/jar)'],
    ['504B0506', 'ZIP (empty)'],
    ['1F8B', 'GZIP archive'],
    ['377ABCAF', '7-Zip archive'],
    ['52617221', 'RAR archive'],
    ['424D', 'BMP image'],
    ['4F676753', 'OGG media'],
    ['664C6143', 'FLAC audio'],
    ['494433', 'MP3 (ID3) audio'],
    ['7F454C46', 'ELF executable'],
    ['0061736D', 'WebAssembly'],
    ['53514C697465', 'SQLite database'],
    ['4D5A', 'Windows EXE/DLL'],
    ['CAFEBABE', 'Java class'],
    ['3C3F786D6C', 'XML document'],
  ];

  function hx(bytes, a, b) {
    return [...bytes.slice(a, b)].map((x) => x.toString(16).padStart(2, '0').toUpperCase()).join('');
  }

  function detect(bytes) {
    const head = hx(bytes, 0, 16);
    if (head.startsWith('52494646')) { // RIFF
      const sub = hx(bytes, 8, 12);
      if (sub === '57454250') return 'WebP image';
      if (sub === '57415645') return 'WAV audio';
      if (sub === '41564920') return 'AVI video';
      return 'RIFF container';
    }
    if (hx(bytes, 4, 8) === '66747970') return 'MP4 / MOV video';
    for (const [sig, name] of SIGS) if (head.startsWith(sig)) return name;
    return '不明';
  }

  file.addEventListener('change', () => {
    const f = file.files && file.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      const bytes = new Uint8Array(reader.result);
      typeEl.textContent = detect(bytes);
      bytesEl.textContent = [...bytes.slice(0, 16)].map((b) => b.toString(16).padStart(2, '0').toUpperCase()).join(' ');
      mimeEl.textContent = f.type || '—';
    };
    reader.readAsArrayBuffer(f.slice(0, 32));
  });
})();
