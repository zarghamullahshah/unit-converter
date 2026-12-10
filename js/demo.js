/* Unit Converter web demo — wiring for index.html. Uses window.UnitConverter
   (the same code as the Node library, loaded from src/convert.js). */
'use strict';

var UNITS = {
  length: [
    ['m', 'Metres (m)'], ['km', 'Kilometres (km)'], ['cm', 'Centimetres (cm)'],
    ['mm', 'Millimetres (mm)'], ['mi', 'Miles (mi)'], ['yd', 'Yards (yd)'],
    ['ft', 'Feet (ft)'], ['in', 'Inches (in)']
  ],
  weight: [
    ['kg', 'Kilograms (kg)'], ['g', 'Grams (g)'], ['mg', 'Milligrams (mg)'],
    ['lb', 'Pounds (lb)'], ['oz', 'Ounces (oz)'], ['t', 'Tonnes (t)']
  ],
  temperature: [['C', 'Celsius (°C)'], ['F', 'Fahrenheit (°F)'], ['K', 'Kelvin (K)']],
  volume: [
    ['L', 'Litres (L)'], ['mL', 'Millilitres (mL)'], ['m3', 'Cubic metres (m³)'],
    ['gal', 'US gallons (gal)'], ['qt', 'US quarts (qt)'], ['pt', 'US pints (pt)'],
    ['cup', 'US cups (cup)'], ['floz', 'US fluid ounces (fl oz)']
  ]
};

var DEFAULTS = { length: ['km', 'mi'], weight: ['kg', 'lb'], temperature: ['C', 'F'], volume: ['gal', 'L'] };
var CONVERT = {
  length: function (v, a, b) { return window.UnitConverter.convertLength(v, a, b); },
  weight: function (v, a, b) { return window.UnitConverter.convertWeight(v, a, b); },
  temperature: function (v, a, b) { return window.UnitConverter.convertTemperature(v, a, b); },
  volume: function (v, a, b) { return window.UnitConverter.convertVolume(v, a, b); }
};

var category = 'length';
var valueEl = document.getElementById('value');
var fromEl = document.getElementById('from');
var toEl = document.getElementById('to');
var resultEl = document.getElementById('result');
var hintEl = document.getElementById('hint');

function fillSelects() {
  var opts = UNITS[category].map(function (u) {
    return '<option value="' + u[0] + '">' + u[1] + '</option>';
  }).join('');
  fromEl.innerHTML = opts;
  toEl.innerHTML = opts;
  fromEl.value = DEFAULTS[category][0];
  toEl.value = DEFAULTS[category][1];
}

function format(n) {
  if (!isFinite(n)) return '—';
  var abs = Math.abs(n);
  if (abs !== 0 && (abs < 0.0001 || abs >= 1e12)) return n.toExponential(4);
  return Number(n.toPrecision(10)).toLocaleString('en-GB');
}

function convert() {
  var raw = valueEl.value.trim();
  var v = Number(raw);
  if (raw === '' || isNaN(v)) {
    resultEl.textContent = 'Enter a number to convert.';
    hintEl.textContent = '';
    return;
  }
  try {
    var out = CONVERT[category](v, fromEl.value, toEl.value);
    var fromLabel = fromEl.options[fromEl.selectedIndex].text;
    var toLabel = toEl.options[toEl.selectedIndex].text;
    resultEl.textContent = format(v) + ' ' + fromLabel + ' = ' + format(out) + ' ' + toLabel;
    hintEl.textContent = '1 ' + fromEl.value + ' = ' + format(CONVERT[category](1, fromEl.value, toEl.value)) + ' ' + toEl.value;
  } catch (e) {
    resultEl.textContent = e.message;
    hintEl.textContent = '';
  }
}

document.querySelectorAll('.tab').forEach(function (tab) {
  tab.addEventListener('click', function () {
    document.querySelectorAll('.tab').forEach(function (t) {
      t.classList.remove('on');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('on');
    tab.setAttribute('aria-selected', 'true');
    category = tab.dataset.cat;
    fillSelects();
    convert();
  });
});

document.getElementById('swap').addEventListener('click', function () {
  var tmp = fromEl.value;
  fromEl.value = toEl.value;
  toEl.value = tmp;
  convert();
});

[valueEl, fromEl, toEl].forEach(function (el) {
  el.addEventListener('input', convert);
  el.addEventListener('change', convert);
});

document.querySelectorAll('[data-ex]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var parts = btn.dataset.ex.split('|');
    var cat = parts[0];
    document.querySelector('.tab[data-cat="' + cat + '"]').click();
    valueEl.value = parts[1];
    fromEl.value = parts[2];
    toEl.value = parts[3];
    convert();
    valueEl.focus();
  });
});

fillSelects();
convert();
