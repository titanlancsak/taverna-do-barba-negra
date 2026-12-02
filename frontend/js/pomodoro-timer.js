/* Timer Pomodoro — 25 min foco / 5 min pausa. Client-side. */
(function () {
  const disp = document.getElementById('po-display');
  if (!disp) return;
  const phaseEl = document.getElementById('po-phase');
  const cyclesEl = document.getElementById('po-cycles');
  const startBtn = document.getElementById('po-start');
  const WORK = 25 * 60, BREAK = 5 * 60;
  let phase = 'work', remaining = WORK, running = false, timer = null, cycles = 0;

  function fmt(s) { return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
  function show() {
    disp.textContent = fmt(Math.max(0, remaining));
    phaseEl.textContent = phase === 'work' ? '集中' : '休憩';
    phaseEl.style.color = phase === 'work' ? 'var(--accent)' : '#34d399';
    cyclesEl.textContent = String(cycles);
  }
  function stop() { running = false; clearInterval(timer); startBtn.textContent = 'スタート'; }

  startBtn.addEventListener('click', () => {
    if (running) { stop(); return; }
    running = true; startBtn.textContent = 'ストップ';
    timer = setInterval(() => {
      remaining--;
      if (remaining < 0) {
        if (phase === 'work') { cycles++; phase = 'break'; remaining = BREAK; }
        else { phase = 'work'; remaining = WORK; }
      }
      show();
    }, 1000);
    show();
  });
  document.getElementById('po-reset').addEventListener('click', () => {
    stop(); phase = 'work'; remaining = WORK; cycles = 0; show();
  });
  show();
})();
