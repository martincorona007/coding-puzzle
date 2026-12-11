const chai = require('chai');
const assert = chai.assert;
const { loadSolution } = require('../helpers/loadSolution');
const { averageValue } = loadSolution('Average_Value_of_Even_Numbers_That_Are_Divisible_by_Three.js', 'averageValue');

describe('2455. Average Value of Even Numbers That Are Divisible by Three', () => {
  it('example 1: [1,3,6,10,12,15] -> 9', () => {
    assert.strictEqual(averageValue([1, 3, 6, 10, 12, 15]), 9);
  });
  it('example 2: [1,2,4,7,10] -> 0', () => {
    assert.strictEqual(averageValue([1, 2, 4, 7, 10]), 0);
  });
  it('rounds the average down: [6,12,12,12] -> 10', () => {
    assert.strictEqual(averageValue([6, 12, 12, 12]), 10);
  });
  it('empty array -> 0', () => {
    assert.strictEqual(averageValue([]), 0);
  });
});
