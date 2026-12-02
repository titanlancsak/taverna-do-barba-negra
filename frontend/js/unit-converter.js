/* Conversor de unidades — comprimento, peso, temperatura, área, volume,
   velocidade e dados. Client-side, conversão ao vivo nos dois sentidos. */
(function () {
  const catEl = document.getElementById('uc-cat');
  if (!catEl) return;

  const inVal = document.getElementById('uc-in-val');
  const inUnit = document.getElementById('uc-in-unit');
  const outVal = document.getElementById('uc-out-val');
  const outUnit = document.getElementById('uc-out-unit');

  // Fatores para a unidade base de cada categoria.
  const UNITS = {
    length: { m: 1, mm: 0.001, cm: 0.01, km: 1000, in: 0.0254, ft: 0.3048, yd: 0.9144, mi: 1609.344 },
    weight: { g: 1, mg: 0.001, kg: 1000, t: 1e6, oz: 28.349523, lb: 453.59237 },
    area: { 'm²': 1, 'cm²': 1e-4, 'mm²': 1e-6, 'km²': 1e6, ha: 1e4, 'ft²': 0.09290304, ac: 4046.8564 },
    volume: { l: 1, ml: 0.001, 'm³': 1000, gal: 3.785411, qt: 0.946353, cup: 0.236588, floz: 0.0295735 },
    speed: { 'm/s': 1, 'km/h': 0.277778, mph: 0.44704, kn: 0.514444, 'ft/s': 0.3048 },
    data: { B: 1, bit: 0.125, KB: 1024, MB: 1048576, GB: 1073741824, TB: 1099511627776 },
  };
  const TEMP = ['°C', '°F', 'K'];

  function unitsFor(cat) {
    return cat === 'temperature' ? TEMP : Object.keys(UNITS[cat]);
  }

  function toBaseTemp(v, u) { // para Celsius
    if (u === '°F') return (v - 32) * 5 / 9;
    if (u === 'K') return v - 273.15;
    return v;
  }
  function fromBaseTemp(c, u) { // de Celsius
    if (u === '°F') return c * 9 / 5 + 32;
    if (u === 'K') return c + 273.15;
    return c;
  }

  function fillUnits() {
    const cat = catEl.value;
    const list = unitsFor(cat);
    const opts = list.map((u) => `<option value="${u}">${u}</option>`).join('');
    inUnit.innerHTML = opts;
    outUnit.innerHTML = opts;
    if (list.length > 1) outUnit.selectedIndex = 1;
  }

  function fmt(n) {
    if (!isFinite(n)) return '';
    const r = Math.round(n * 1e6) / 1e6;
    return String(r);
  }

  function convert() {
    const cat = catEl.value;
    const v = parseFloat(inVal.value);
    if (!isFinite(v)) { outVal.value = ''; return; }
    let result;
    if (cat === 'temperature') {
      result = fromBaseTemp(toBaseTemp(v, inUnit.value), outUnit.value);
    } else {
      const t = UNITS[cat];
      result = (v * t[inUnit.value]) / t[outUnit.value];
    }
    outVal.value = fmt(result);
  }

  catEl.addEventListener('change', () => { fillUnits(); convert(); });
  [inVal, inUnit, outUnit].forEach((el) => el.addEventListener('input', convert));

  fillUnits();
  convert();
})();
