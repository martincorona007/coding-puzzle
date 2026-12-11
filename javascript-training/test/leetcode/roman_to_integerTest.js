const chai = require('chai');
const assert = chai.assert;
const { loadSolution } = require('../helpers/loadSolution');
const { romanToInt } = loadSolution('roman_to_integer.js', 'romanToInt');

describe('13. Roman to Integer', () => {
  it('example 1: "III" -> 3', () => {
    assert.strictEqual(romanToInt('III'), 3);
  });
  it('example 2: "LVIII" -> 58', () => {
    assert.strictEqual(romanToInt('LVIII'), 58);
  });
  it('example 3: "MCMXCIV" -> 1994', () => {
    assert.strictEqual(romanToInt('MCMXCIV'), 1994);
  });
  it('subtractive pairs: IV, IX, XL, CM', () => {
    assert.strictEqual(romanToInt('IV'), 4);
    assert.strictEqual(romanToInt('IX'), 9);
    assert.strictEqual(romanToInt('XL'), 40);
    assert.strictEqual(romanToInt('CM'), 900);
  });
});
