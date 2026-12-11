const chai = require('chai');
const assert = chai.assert;
const { loadSolution } = require('../helpers/loadSolution');
const { pivotInteger } = loadSolution('Find_the_Pivot_Integer.js', 'pivotInteger');

describe('2485. Find the Pivot Integer', () => {
  it('example 1: n = 8 -> 6', () => {
    assert.strictEqual(pivotInteger(8), 6);
  });
  it('example 2: n = 1 -> 1', () => {
    assert.strictEqual(pivotInteger(1), 1);
  });
  it('example 3: n = 4 has no pivot -> -1', () => {
    assert.strictEqual(pivotInteger(4), -1);
  });
});
