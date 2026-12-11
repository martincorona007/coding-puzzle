const chai = require('chai');
const assert = chai.assert;
const { loadSolution } = require('../helpers/loadSolution');
const { search } = loadSolution('binary_search.js', 'search');

describe('704. Binary Search', () => {
  const nums = [-1, 0, 3, 5, 9, 12];
  it('example 1: target 9 -> index 4', () => {
    assert.strictEqual(search(nums, 9), 4);
  });
  it('example 2: target 2 is missing -> -1', () => {
    assert.strictEqual(search(nums, 2), -1);
  });
  it('finds the first element', () => {
    assert.strictEqual(search(nums, -1), 0);
  });
  it('finds the last element', () => {
    assert.strictEqual(search(nums, 12), 5);
  });
  it('single element array', () => {
    assert.strictEqual(search([5], 5), 0);
    assert.strictEqual(search([5], -5), -1);
  });
});
