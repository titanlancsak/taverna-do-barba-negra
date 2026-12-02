/* Contador de caracteres/palavras/linhas — ao vivo. */
(function () {
  const input = document.getElementById('cc-input');
  if (!input) return;

  const chars = document.getElementById('cc-chars');
  const charsNs = document.getElementById('cc-chars-ns');
  const words = document.getElementById('cc-words');
  const lines = document.getElementById('cc-lines');

  function count() {
    const t = input.value;
    // Conta por code points (lida melhor com emoji/CJK que t.length).
    chars.textContent = [...t].length;
    charsNs.textContent = [...t.replace(/\s/g, '')].length;
    const w = t.trim().match(/\S+/g);
    words.textContent = w ? w.length : 0;
    lines.textContent = t === '' ? 0 : t.split('\n').length;
  }

  input.addEventListener('input', count);
  count();
})();
