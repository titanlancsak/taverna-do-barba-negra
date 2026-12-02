/* Diff checker por linha (LCS) — client-side. */
(function () {
  const a = document.getElementById('diff-a');
  if (!a) return;

  const b = document.getElementById('diff-b');
  const out = document.getElementById('diff-output');
  const statusEl = document.getElementById('diff-status');

  // Diff por linha via LCS clássico.
  function diffLines(oldLines, newLines) {
    const n = oldLines.length, m = newLines.length;
    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        dp[i][j] = oldLines[i] === newLines[j]
          ? dp[i + 1][j + 1] + 1
          : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
    const res = [];
    let i = 0, j = 0;
    while (i < n && j < m) {
      if (oldLines[i] === newLines[j]) { res.push(['same', oldLines[i]]); i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) { res.push(['del', oldLines[i]]); i++; }
      else { res.push(['add', newLines[j]]); j++; }
    }
    while (i < n) { res.push(['del', oldLines[i++]]); }
    while (j < m) { res.push(['add', newLines[j++]]); }
    return res;
  }

  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function run() {
    out.innerHTML = '';
    statusEl.textContent = '';
    const rows = diffLines(a.value.split('\n'), b.value.split('\n'));
    const changed = rows.some((r) => r[0] !== 'same');
    if (!changed) { statusEl.textContent = '差分なし'; return; }
    const sign = { same: ' ', add: '+', del: '-' };
    // Spans em display:block já quebram linha; não juntar com "\n" (o <pre>
    // preservaria o "\n" e dobraria o espaçamento).
    out.innerHTML = rows
      .map((r) => `<span class="diff-${r[0]}">${sign[r[0]]} ${esc(r[1]) || ' '}</span>`)
      .join('');
  }

  document.getElementById('diff-run').addEventListener('click', run);
  document.getElementById('diff-clear').addEventListener('click', () => {
    a.value = ''; b.value = ''; out.innerHTML = ''; statusEl.textContent = '';
  });
})();
