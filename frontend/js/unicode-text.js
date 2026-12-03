/* Estilos de texto Unicode (negrito, itálico, script, bolhas, de cabeça p/ baixo…).
   Um só engine: <main data-ut data-style="bold"> aplica um estilo;
   data-style="all" lista todos (fancy text). Client-side. */
(function () {
  const cp = (n) => String.fromCodePoint(n);
  function offset(up, lo, dg, exc) {
    const m = {};
    for (let i = 0; i < 26; i++) { m[String.fromCharCode(65 + i)] = cp(up + i); m[String.fromCharCode(97 + i)] = cp(lo + i); }
    if (dg != null) for (let i = 0; i < 10; i++) m[String.fromCharCode(48 + i)] = cp(dg + i);
    if (exc) Object.assign(m, exc);
    return m;
  }
  const SMALLCAPS = { a: 'ᴀ', b: 'ʙ', c: 'ᴄ', d: 'ᴅ', e: 'ᴇ', f: 'ꜰ', g: 'ɢ', h: 'ʜ', i: 'ɪ', j: 'ᴊ', k: 'ᴋ', l: 'ʟ', m: 'ᴍ', n: 'ɴ', o: 'ᴏ', p: 'ᴘ', q: ' q'.trim(), r: 'ʀ', s: 'ꜱ', t: 'ᴛ', u: 'ᴜ', v: 'ᴠ', w: 'ᴡ', x: 'x', y: 'ʏ', z: 'ᴢ' };
  const UPSIDE = { a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ', i: 'ᴉ', j: 'ɾ', k: 'ʞ', l: 'l', m: 'ɯ', n: 'u', o: 'o', p: 'd', q: 'b', r: 'ɹ', s: 's', t: 'ʇ', u: 'n', v: 'ʌ', w: 'ʍ', x: 'x', y: 'ʎ', z: 'z', '.': '˙', ',': "'", '?': '¿', '!': '¡', "'": ',', '(': ')', ')': '(', '[': ']', ']': '[', '{': '}', '}': '{', '<': '>', '>': '<', '_': '‾', '&': '⅋', '1': 'Ɩ', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ', '5': 'ϛ', '6': '9', '7': 'ㄥ', '8': '8', '9': '6', '0': '0' };
  function tableMap(t) { const m = {}; for (const k in t) { m[k] = t[k]; m[k.toUpperCase()] = t[k]; } return m; }
  function combine(mark) { return { __combine: mark }; }

  const STYLES = [
    ['bold', '太字', offset(0x1D400, 0x1D41A, 0x1D7CE)],
    ['italic', '斜体', offset(0x1D434, 0x1D44E, null, { h: 'ℎ' })],
    ['bolditalic', '太字斜体', offset(0x1D468, 0x1D482)],
    ['script', '筆記体', offset(0x1D49C, 0x1D4B6, null, { B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ', e: 'ℯ', g: 'ℊ', o: 'ℴ' })],
    ['boldscript', '太字筆記体', offset(0x1D4D0, 0x1D4EA)],
    ['fraktur', 'フラクトゥール', offset(0x1D504, 0x1D51E, null, { C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ' })],
    ['doublestruck', '白抜き', offset(0x1D538, 0x1D552, 0x1D7D8, { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' })],
    ['sansbold', 'ゴシック太字', offset(0x1D5D4, 0x1D5EE, 0x1D7EC)],
    ['monospace', '等幅', offset(0x1D670, 0x1D68A, 0x1D7F6)],
    ['fullwidth', '全角', offset(0xFF21, 0xFF41, 0xFF10)],
    ['smallcaps', 'スモールキャップ', tableMap(SMALLCAPS)],
    ['bubble', '丸囲み', offset(0x24B6, 0x24D0, null, { 0: '⓪', 1: '①', 2: '②', 3: '③', 4: '④', 5: '⑤', 6: '⑥', 7: '⑦', 8: '⑧', 9: '⑨' })],
    ['square', '四角囲み', offset(0x1F130, 0x1F130)],
    ['upsidedown', '逆さ文字', UPSIDE],
    ['strike', '取り消し線', combine('̶')],
    ['underline', '下線', combine('̲')],
  ];
  const BY_ID = {}; STYLES.forEach((s) => BY_ID[s[0]] = s);

  function apply(map, text) {
    if (map.__combine) { let o = ''; for (const ch of text) o += ch + (ch === ' ' ? '' : map.__combine); return o; }
    let o = ''; for (const ch of text) { o += (ch in map) ? map[ch] : ((map === UPSIDE) ? ch : (map[ch.toLowerCase()] || ch)); }
    if (map === UPSIDE) return o.split('').reverse().join('');
    return o;
  }

  const root = document.querySelector('[data-ut]');
  if (!root) return;
  const style = root.getAttribute('data-style') || 'bold';
  const input = document.getElementById('ut-in');
  const status = document.getElementById('ut-status');

  if (style === 'all') {
    const list = document.getElementById('ut-list');
    function render() {
      const txt = input.value || '';
      list.innerHTML = '';
      STYLES.forEach(([id, label, map]) => {
        const row = document.createElement('div'); row.className = 'ut-row';
        const out = apply(map, txt);
        const span = document.createElement('span'); span.className = 'ut-result'; span.textContent = out || '…';
        const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'btn-ghost ut-copy'; btn.textContent = 'コピー';
        btn.addEventListener('click', () => navigator.clipboard.writeText(out).then(() => { status.textContent = 'コピーしました'; }));
        row.appendChild(span); row.appendChild(btn); list.appendChild(row);
      });
    }
    input.addEventListener('input', render); render();
  } else {
    const out = document.getElementById('ut-out');
    const copy = document.getElementById('ut-copy');
    const map = (BY_ID[style] || BY_ID.bold)[2];
    function render() { out.value = apply(map, input.value || ''); }
    input.addEventListener('input', render);
    copy.addEventListener('click', () => navigator.clipboard.writeText(out.value || '').then(() => { status.textContent = 'コピーしました'; }));
    render();
  }
})();
