/* Foto da webcam — captura com contagem regressiva. Client-side. */
(function () {
  const start = document.getElementById('cam-start');
  if (!start) return;
  const video = document.getElementById('cam-video');
  const canvas = document.getElementById('cam-canvas');
  const shot = document.getElementById('cam-shot');
  const dl = document.getElementById('cam-download');
  const status = document.getElementById('cam-status');
  const ctx = canvas.getContext('2d');
  let stream = null;

  start.addEventListener('click', async () => {
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: true });
      video.srcObject = stream; await video.play();
      shot.disabled = false; status.textContent = '';
    } catch (e) {
      status.textContent = 'カメラにアクセスできません';
    }
  });
  shot.addEventListener('click', async () => {
    if (!stream) return;
    for (let n = 3; n >= 1; n--) { status.textContent = String(n); await new Promise((r) => setTimeout(r, 800)); }
    status.textContent = '';
    canvas.width = video.videoWidth; canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0);
    canvas.hidden = false; video.hidden = true;
    dl.disabled = false;
    stream.getTracks().forEach((t) => t.stop()); stream = null;
  });
  dl.addEventListener('click', () => {
    canvas.toBlob((b) => {
      const u = URL.createObjectURL(b); const a = document.createElement('a');
      a.href = u; a.download = 'photo.png'; a.click(); URL.revokeObjectURL(u);
    }, 'image/png');
  });
  window.addEventListener('pagehide', () => { if (stream) stream.getTracks().forEach((t) => t.stop()); });
})();
