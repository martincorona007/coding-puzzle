const chai = require('chai');
const assert = chai.assert;
const { loadSolution } = require('../helpers/loadSolution');
const { searchInsert } = loadSolution('Search_Insert_Position.js', 'searchInsert');

describe('35. Search Insert Position', () => {
  const nums = [1, 3, 5, 6];
  it('example 1: target 5 is found -> 2', () => {
    assert.strictEqual(searchInsert(nums, 5), 2);
  });
  it('example 2: target 2 goes between 1 and 3 -> 1', () => {
    assert.strictEqual(searchInsert(nums, 2), 1);
  });
  it('example 3: target 7 goes at the end -> 4', () => {
    assert.strictEqual(searchInsert(nums, 7), 4);
  });
  it('target smaller than everything -> 0', () => {
    assert.strictEqual(searchInsert(nums, 0), 0);
  });
});
