const chai = require('chai');
const assert = chai.assert;
const { loadSolution } = require('../helpers/loadSolution');
const { sortColors } = loadSolution('Sort_Colors.js', 'sortColors');

describe('75. Sort Colors', () => {
  it('example 1: [2,0,2,1,1,0] -> [0,0,1,1,2,2] (sorted in place)', () => {
    const nums = [2, 0, 2, 1, 1, 0];
    sortColors(nums);
    assert.deepEqual(nums, [0, 0, 1, 1, 2, 2]);
  });
  it('example 2: [2,0,1] -> [0,1,2]', () => {
    const nums = [2, 0, 1];
    sortColors(nums);
    assert.deepEqual(nums, [0, 1, 2]);
  });
  it('single element', () => {
    const nums = [0];
    sortColors(nums);
    assert.deepEqual(nums, [0]);
  });
  it('already sorted stays the same', () => {
    const nums = [0, 1, 2];
    sortColors(nums);
    assert.deepEqual(nums, [0, 1, 2]);
  });
});
