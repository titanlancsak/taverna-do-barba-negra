/* Base64 encode/decode — UTF-8 safe (suporta japonês/emoji). */
(function () {
  const input = document.getElementById('b64-input');
  if (!input) return;

  const output = document.getElementById('b64-output');
  const status = document.getElementById('status-message');

  function setStatus(msg, ok) {
    status.textContent = msg;
    status.style.color = ok ? 'var(--accent)' : 'var(--danger)';
  }

  function encode() {
    try {
      const bytes = new TextEncoder().encode(input.value);
      let bin = '';
      bytes.forEach((b) => { bin += String.fromCharCode(b); });
      output.value = btoa(bin);
      setStatus('', true);
    } catch (e) {
      setStatus('エンコードできませんでした。', false);
    }
  }

  function decode() {
    try {
      const bin = atob(input.value.trim());
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      output.value = new TextDecoder().decode(bytes);
      setStatus('', true);
    } catch (e) {
      output.value = '';
      setStatus('無効なBase64です。', false);
    }
  }

  document.getElementById('b64-encode').addEventListener('click', encode);
  document.getElementById('b64-decode').addEventListener('click', decode);
  document.getElementById('b64-clear').addEventListener('click', () => {
    input.value = ''; output.value = ''; setStatus('', true);
  });
  document.getElementById('b64-copy').addEventListener('click', () => {
    if (!output.value) return;
    navigator.clipboard.writeText(output.value).then(() => {
      setStatus('コピーしました', true);
      setTimeout(() => setStatus('', true), 1500);
    });
  });
})();
