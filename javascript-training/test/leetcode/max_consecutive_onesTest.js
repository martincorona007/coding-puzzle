const chai = require('chai');
const assert = chai.assert;
const { loadSolution } = require('../helpers/loadSolution');
const { findMaxConsecutiveOnes } = loadSolution('max_consecutive_ones.js', 'findMaxConsecutiveOnes');

describe('485. Max Consecutive Ones', () => {
  it('example 1: [1,1,0,1,1,1] -> 3', () => {
    assert.strictEqual(findMaxConsecutiveOnes([1, 1, 0, 1, 1, 1]), 3);
  });
  it('example 2: [1,0,1,1,0,1] -> 2', () => {
    assert.strictEqual(findMaxConsecutiveOnes([1, 0, 1, 1, 0, 1]), 2);
  });
  it('no ones -> 0', () => {
    assert.strictEqual(findMaxConsecutiveOnes([0, 0]), 0);
  });
  it('all ones', () => {
    assert.strictEqual(findMaxConsecutiveOnes([1, 1, 1, 1]), 4);
  });
});
