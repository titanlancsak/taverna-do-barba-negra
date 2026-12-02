/* Busca de MIME type por extensão de arquivo. Client-side, ao vivo. */
(function () {
  const inp = document.getElementById('ml-input');
  if (!inp) return;
  const out = document.getElementById('ml-output');

  const MIME = {
    txt: 'text/plain', md: 'text/markdown', html: 'text/html', htm: 'text/html', css: 'text/css',
    csv: 'text/csv', js: 'text/javascript', mjs: 'text/javascript', json: 'application/json',
    xml: 'application/xml', yaml: 'application/yaml', yml: 'application/yaml', pdf: 'application/pdf',
    zip: 'application/zip', gz: 'application/gzip', tar: 'application/x-tar', '7z': 'application/x-7z-compressed',
    rar: 'application/vnd.rar', doc: 'application/msword',
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    xls: 'application/vnd.ms-excel',
    xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    ppt: 'application/vnd.ms-powerpoint',
    pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp',
    svg: 'image/svg+xml', bmp: 'image/bmp', ico: 'image/x-icon', tif: 'image/tiff', tiff: 'image/tiff',
    avif: 'image/avif', heic: 'image/heic', mp3: 'audio/mpeg', wav: 'audio/wav', ogg: 'audio/ogg',
    oga: 'audio/ogg', flac: 'audio/flac', aac: 'audio/aac', m4a: 'audio/mp4', mp4: 'video/mp4',
    m4v: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime', avi: 'video/x-msvideo',
    mkv: 'video/x-matroska', ttf: 'font/ttf', otf: 'font/otf', woff: 'font/woff', woff2: 'font/woff2',
    wasm: 'application/wasm', bin: 'application/octet-stream', apk: 'application/vnd.android.package-archive',
  };

  function run() {
    const e = inp.value.trim().toLowerCase().replace(/^\./, '');
    out.value = e ? (MIME[e] || '不明') : '';
  }
  inp.addEventListener('input', run);
  run();
})();
