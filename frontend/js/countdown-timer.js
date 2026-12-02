/* Timer de contagem regressiva — min:seg. Client-side. */
(function () {
  const min = document.getElementById('ct-min');
  if (!min) return;
  const sec = document.getElementById('ct-sec');
  const disp = document.getElementById('ct-display');
  const startBtn = document.getElementById('ct-start');
  let remaining = 0, running = false, timer = null;

  function fmt(s) {
    const m = Math.floor(s / 60);
    return String(m).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }
  function show() { disp.textContent = fmt(Math.max(0, remaining)); }

  function stop() { running = false; clearInterval(timer); startBtn.textContent = 'スタート'; }

  startBtn.addEventListener('click', () => {
    if (running) { stop(); return; }
    if (remaining <= 0) remaining = (parseInt(min.value, 10) || 0) * 60 + (parseInt(sec.value, 10) || 0);
    if (remaining <= 0) return;
    running = true; startBtn.textContent = 'ストップ';
    timer = setInterval(() => {
      remaining--;
      show();
      if (remaining <= 0) { stop(); disp.classList.add('timer-done'); }
    }, 1000);
    disp.classList.remove('timer-done');
    show();
  });
  document.getElementById('ct-reset').addEventListener('click', () => {
    stop(); remaining = 0; disp.classList.remove('timer-done'); show();
  });
  show();
})();
