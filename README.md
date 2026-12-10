# Unit Converter (JavaScript / Node.js)

A small, dependency-free unit conversion library for Node.js — length, weight, temperature and volume, with strict input validation and a full test suite using Node's built-in test runner. It also ships as a web demo: open `index.html` in a browser and convert without installing anything.

## Web demo

**Live demo:** https://zarghamullahshah.github.io/unit-converter/

`index.html` is a working converter in the browser — length, weight,
temperature and volume tabs, live results, unit swap and one-click examples.
`src/convert.js` directly (the library also attaches to `window` as
`UnitConverter` when there is no `module`), so the page and the library can
never disagree on a number.

## Usage

```js
const { convertLength, convertWeight, convertTemperature, convertVolume } = require('./src/convert');

convertLength(1, 'mi', 'km');        // 1.609344
convertWeight(70, 'kg', 'lb');       // 154.323...
convertTemperature(100, 'C', 'F');   // 212
convertVolume(1, 'gal', 'L');        // 3.785411784
```

Supported units:

- **Length:** `m`, `km`, `cm`, `mm`, `mi`, `yd`, `ft`, `in`
- **Weight:** `kg`, `g`, `mg`, `lb`, `oz`, `t`
- **Temperature:** `C`, `F`, `K`
- **Volume:** `L`, `mL`, `m3`, `gal`, `qt`, `pt`, `cup`, `floz` (US customary gallons, quarts, pints, cups and fluid ounces)

Invalid values throw a `TypeError`; unknown units throw a `RangeError`.

## Run the tests

```bash
npm test   # uses node --test, no dependencies to install
```

## Project structure

```
├── index.html            # Web demo (GitHub Pages)
├── css/demo.css          # Demo styling
├── js/demo.js            # Demo wiring (uses window.UnitConverter)
├── src/convert.js        # The conversion library (Node + browser)
└── test/convert.test.js  # Tests (node:test + node:assert)
```

## Author

**Zargham Ullah Shah** — Full Stack Web Developer | Salesforce CRM Specialist
GitHub: [@zarghamullahshah](https://github.com/zarghamullahshah)
