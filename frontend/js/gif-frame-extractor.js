/* GIF frame extractor — separa um GIF animado em frames (PNG). Usa ImageDecoder nativo. */
(function () {
  const file = document.getElementById('gf-file');
  if (!file) return;
  const out = document.getElementById('gf-out');
  const status = document.getElementById('gf-status');

  file.addEventListener('change', async () => {
    const f = file.files && file.files[0]; if (!f) return;
    out.innerHTML = ''; status.textContent = '…';
    if (typeof ImageDecoder === 'undefined') { status.textContent = 'このブラウザでは対応していません'; return; }
    try {
      const buf = await f.arrayBuffer();
      const dec = new ImageDecoder({ data: buf, type: 'image/gif' });
      await dec.tracks.ready;
      const track = dec.tracks.selectedTrack;
      const count = track ? track.frameCount : 1;
      let n = 0;
      for (let i = 0; i < count; i++) {
        let result;
        try { result = await dec.decode({ frameIndex: i }); } catch (e) { break; }
        const frame = result.image;
        const c = document.createElement('canvas'); c.width = frame.displayWidth || frame.codedWidth; c.height = frame.displayHeight || frame.codedHeight;
        c.getContext('2d').drawImage(frame, 0, 0);
        frame.close && frame.close();
        const a = document.createElement('a');
        a.className = 'split-tile'; a.href = c.toDataURL('image/png');
        a.download = 'frame-' + String(i + 1).padStart(3, '0') + '.png'; a.title = '#' + (i + 1);
        const t = document.createElement('img'); t.src = a.href; a.appendChild(t);
        const span = document.createElement('span'); span.className = 'tile-label'; span.textContent = '#' + (i + 1); a.appendChild(span);
        out.appendChild(a); n++;
      }
      status.textContent = n + ' / ' + count;
    } catch (e) {
      status.textContent = '読み込めません';
    }
  });
})();
