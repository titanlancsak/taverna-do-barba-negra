/* Redator de texto — tarja e-mails, telefones, cartões e palavras. Client-side. */
(function () {
  const input = document.getElementById('tr-in');
  if (!input) return;
  const out = document.getElementById('tr-out');
  const emails = document.getElementById('tr-emails');
  const phones = document.getElementById('tr-phones');
  const cards = document.getElementById('tr-cards');
  const words = document.getElementById('tr-words');
  const copy = document.getElementById('tr-copy');
  const status = document.getElementById('tr-status');

  function block(s) { return '█'.repeat(Math.max(4, [...s].length)); }
  function render() {
    let t = input.value || '';
    if (cards.checked) t = t.replace(/\b(?:\d[ -]?){13,16}\b/g, (m) => block(m));
    if (emails.checked) t = t.replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, (m) => block(m));
    if (phones.checked) t = t.replace(/(?:\+?\d[\d ().-]{7,}\d)/g, (m) => block(m));
    const custom = (words.value || '').split(/[\n,]+/).map((s) => s.trim()).filter(Boolean);
    custom.forEach((w) => {
      const esc = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      t = t.replace(new RegExp(esc, 'gi'), (m) => block(m));
    });
    out.value = t;
  }
  [input, emails, phones, cards, words].forEach((e) => e.addEventListener('input', render));
  copy.addEventListener('click', () => navigator.clipboard.writeText(out.value || '').then(() => { status.textContent = 'コピーしました'; }));
  render();
})();
