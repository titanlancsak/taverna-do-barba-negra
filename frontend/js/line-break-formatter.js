/* Formatador de quebras — mantém linhas em branco em IG/LinkedIn. Client-side. */
(function () {
  const input = document.getElementById('lbf-in');
  if (!input) return;
  const out = document.getElementById('lbf-out');
  const copy = document.getElementById('lbf-copy');
  const status = document.getElementById('lbf-status');
  const INVIS = '⁣'; // invisible separator

  function render() {
    out.value = (input.value || '').split('\n').map((ln) => (ln.trim() === '' ? INVIS : ln)).join('\n');
  }
  input.addEventListener('input', render);
  copy.addEventListener('click', () => navigator.clipboard.writeText(out.value || '').then(() => { status.textContent = 'コピーしました'; }));
  render();
})();
