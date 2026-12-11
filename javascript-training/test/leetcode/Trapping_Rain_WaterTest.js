const chai = require('chai');
const assert = chai.assert;
const { loadSolution } = require('../helpers/loadSolution');
const { trap } = loadSolution('Trapping_Rain_Water.js', 'trap');

describe('42. Trapping Rain Water', () => {
  it('example 1: [0,1,0,2,1,0,1,3,2,1,2,1] -> 6', () => {
    assert.strictEqual(trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]), 6);
  });
  it('example 2: [4,2,0,3,2,5] -> 9', () => {
    assert.strictEqual(trap([4, 2, 0, 3, 2, 5]), 9);
  });
  it('no walls -> 0', () => {
    assert.strictEqual(trap([]), 0);
  });
  it('ascending bars hold no water -> 0', () => {
    assert.strictEqual(trap([1, 2, 3]), 0);
  });
});
