/* Calculadora de IMC (BMI). Client-side, ao vivo. */
(function () {
  const w = document.getElementById('bmi-weight');
  if (!w) return;
  const h = document.getElementById('bmi-height');
  const valEl = document.getElementById('bmi-value');
  const catEl = document.getElementById('bmi-cat');

  function run() {
    const kg = parseFloat(w.value), cm = parseFloat(h.value);
    if (!isFinite(kg) || !isFinite(cm) || cm <= 0 || kg <= 0) { valEl.textContent = '—'; catEl.textContent = '—'; return; }
    const bmi = kg / Math.pow(cm / 100, 2);
    valEl.textContent = (Math.round(bmi * 10) / 10).toFixed(1);
    let cat, color;
    if (bmi < 18.5) { cat = '低体重'; color = '#6c8cff'; }
    else if (bmi < 25) { cat = '標準'; color = '#34d399'; }
    else if (bmi < 30) { cat = '過体重'; color = '#f2a65c'; }
    else { cat = '肥満'; color = '#e5565b'; }
    catEl.textContent = cat;
    catEl.style.color = color;
  }

  [w, h].forEach((el) => el.addEventListener('input', run));
  run();
})();
