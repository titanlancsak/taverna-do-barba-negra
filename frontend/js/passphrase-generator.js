/* Gerador de frase-senha — palavras aleatórias (crypto). Client-side.
   Lista curta de palavras comuns; não é a lista EFF completa. */
(function () {
  const wordsEl = document.getElementById('pp-words');
  if (!wordsEl) return;

  const sep = document.getElementById('pp-sep');
  const out = document.getElementById('pp-output');
  const statusEl = document.getElementById('pp-status');

  const WORDS = (
    'able acid aged also area army away baby back ball band bank base bath bear ' +
    'beat been bell belt bird blue boat body bone book boot born boss both bowl ' +
    'bulk bush busy cake call calm camp card care cart case cash cell chat chip ' +
    'city clay clip club coal coat code coin cold come cook cool cope copy core ' +
    'corn cost crew crop dark data date dawn deal deep deer desk dial diet dirt ' +
    'dish dock door dose dove down drag draw drop drum dual duck dust duty each ' +
    'earn ease east easy edge exit face fact fair fall farm fast fate fear feed ' +
    'feel file fill film find fine fire fish five flag flat flow fold food foot ' +
    'ford form fort four free frog fuel full fund gain game gate gear gift girl ' +
    'give glad goal goat gold golf good gray grid grip grow gulf hair half hall ' +
    'hand hang hard harm hawk head heal heap hear heat herb hero hide high hill ' +
    'hint hold hole holy home hope horn host hour huge hunt idea inch iron item ' +
    'jade jazz join jump jury keen keep kind king kiss kite knee knot lace lake ' +
    'lamp land lane lava lawn lead leaf lean leap left lend lens life lift like ' +
    'lime line link lion list live load loan lock loft long look loop lord lose ' +
    'loud love luck lung made mail main make mama many mark mask mass mate math'
  ).split(' ').filter(Boolean);

  function clamp(v, min, max, def) {
    v = parseInt(v, 10);
    if (!Number.isFinite(v)) return def;
    return Math.min(max, Math.max(min, v));
  }

  function pick(n) {
    const buf = crypto.getRandomValues(new Uint32Array(n));
    const chosen = [];
    for (let i = 0; i < n; i++) chosen.push(WORDS[buf[i] % WORDS.length]);
    return chosen;
  }

  function generate() {
    const n = clamp(wordsEl.value, 2, 12, 4);
    wordsEl.value = n;
    const s = sep.value.length ? sep.value : '-';
    out.value = pick(n).join(s);
    statusEl.className = 'tool-status';
    statusEl.textContent = '';
  }

  document.getElementById('pp-gen').addEventListener('click', generate);
  document.getElementById('pp-copy').addEventListener('click', () => {
    if (!out.value) return;
    navigator.clipboard.writeText(out.value).then(() => {
      statusEl.className = 'tool-status';
      statusEl.textContent = 'コピーしました';
    });
  });
  generate();
})();
