/* Gerador de Lorem Ipsum — client-side. */
(function () {
  const form = document.getElementById('lorem-form');
  if (!form) return;

  const count = document.getElementById('lorem-count');
  const output = document.getElementById('lorem-output');
  const status = document.getElementById('status-message');

  const WORDS = ('lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod ' +
    'tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis ' +
    'nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis ' +
    'aute irure in reprehenderit voluptate velit esse cillum eu fugiat nulla pariatur ' +
    'excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt ' +
    'mollit anim id est laborum').split(' ');

  function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

  function sentence() {
    const n = rand(8, 16);
    const w = [];
    for (let i = 0; i < n; i++) w.push(WORDS[rand(0, WORDS.length - 1)]);
    const s = w.join(' ');
    return s.charAt(0).toUpperCase() + s.slice(1) + '.';
  }

  function paragraph() {
    const n = rand(3, 6);
    const s = [];
    for (let i = 0; i < n; i++) s.push(sentence());
    return s.join(' ');
  }

  function generate() {
    const n = Math.min(50, Math.max(1, Number(count.value) || 1));
    const p = [];
    for (let i = 0; i < n; i++) p.push(paragraph());
    output.value = p.join('\n\n');
  }

  form.addEventListener('submit', (e) => { e.preventDefault(); generate(); });

  document.getElementById('lorem-copy').addEventListener('click', () => {
    if (!output.value) return;
    navigator.clipboard.writeText(output.value).then(() => {
      status.textContent = 'コピーしました';
      setTimeout(() => { status.textContent = ''; }, 1500);
    });
  });

  generate();
})();
