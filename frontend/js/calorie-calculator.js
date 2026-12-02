/* Calorias (Mifflin-St Jeor) — BMR e TDEE. Client-side, ao vivo. */
(function () {
  const gender = document.getElementById('ca-gender');
  if (!gender) return;
  const age = document.getElementById('ca-age');
  const weight = document.getElementById('ca-weight');
  const height = document.getElementById('ca-height');
  const act = document.getElementById('ca-activity');
  const bmrEl = document.getElementById('ca-bmr');
  const tdeeEl = document.getElementById('ca-tdee');

  function run() {
    const a = parseFloat(age.value), w = parseFloat(weight.value), h = parseFloat(height.value);
    if (!(a > 0) || !(w > 0) || !(h > 0)) { bmrEl.textContent = '—'; tdeeEl.textContent = '—'; return; }
    const bmr = 10 * w + 6.25 * h - 5 * a + (gender.value === 'male' ? 5 : -161);
    const tdee = bmr * parseFloat(act.value);
    bmrEl.textContent = Math.round(bmr) + ' kcal';
    tdeeEl.textContent = Math.round(tdee) + ' kcal';
  }
  [gender, age, weight, height, act].forEach((el) => el.addEventListener('input', run));
  run();
})();
