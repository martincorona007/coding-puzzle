const chai = require('chai');
const assert = chai.assert;
const { loadSolution } = require('../helpers/loadSolution');
const { countNegatives } = loadSolution('count_negative_numbers_in_a_sorted_matrix.js', 'countNegatives');

describe('1351. Count Negative Numbers in a Sorted Matrix', () => {
  it('example 1 -> 8', () => {
    const grid = [[4, 3, 2, -1], [3, 2, 1, -1], [1, 1, -1, -2], [-1, -1, -2, -3]];
    assert.strictEqual(countNegatives(grid), 8);
  });
  it('example 2: no negatives -> 0', () => {
    assert.strictEqual(countNegatives([[3, 2], [1, 0]]), 0);
  });
  it('all negatives', () => {
    assert.strictEqual(countNegatives([[-1, -2], [-3, -4]]), 4);
  });
  it('single cell', () => {
    assert.strictEqual(countNegatives([[-1]]), 1);
  });
});
