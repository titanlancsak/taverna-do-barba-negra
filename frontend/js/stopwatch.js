/* Cronômetro — start/stop, volta e reset. Client-side. */
(function () {
  const disp = document.getElementById('sw-display');
  if (!disp) return;
  const laps = document.getElementById('sw-laps');
  const startBtn = document.getElementById('sw-start');
  let base = 0, elapsed = 0, running = false, timer = null, n = 0;

  function fmt(ms) {
    const cs = Math.floor(ms / 10) % 100;
    const s = Math.floor(ms / 1000) % 60;
    const m = Math.floor(ms / 60000);
    const p = (x) => String(x).padStart(2, '0');
    return p(m) + ':' + p(s) + '.' + p(cs);
  }
  function tick() { disp.textContent = fmt(elapsed + (running ? Date.now() - base : 0)); }

  startBtn.addEventListener('click', () => {
    if (running) {
      elapsed += Date.now() - base; running = false;
      clearInterval(timer); startBtn.textContent = 'スタート';
    } else {
      base = Date.now(); running = true;
      timer = setInterval(tick, 31); startBtn.textContent = 'ストップ';
    }
    tick();
  });
  document.getElementById('sw-lap').addEventListener('click', () => {
    if (!running && elapsed === 0) return;
    const t = elapsed + (running ? Date.now() - base : 0);
    const li = document.createElement('div');
    li.className = 'kv-row';
    li.innerHTML = '<span class="kv-label">#' + (++n) + '</span><span class="kv-val">' + fmt(t) + '</span>';
    laps.prepend(li);
  });
  document.getElementById('sw-reset').addEventListener('click', () => {
    running = false; clearInterval(timer); elapsed = 0; n = 0;
    laps.innerHTML = ''; startBtn.textContent = 'スタート'; tick();
  });
  tick();
})();
