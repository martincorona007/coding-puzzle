const chai = require('chai');
const assert = chai.assert;
const { loadSolution } = require('../helpers/loadSolution');
const { searchRange } = loadSolution('find_first_and_last_position_of_element_in_sorted_array.js', 'searchRange');

describe('34. Find First and Last Position of Element in Sorted Array', () => {
  it('example 1: [5,7,7,8,8,10], 8 -> [3,4]', () => {
    assert.deepEqual(searchRange([5, 7, 7, 8, 8, 10], 8), [3, 4]);
  });
  it('example 2: target not found -> [-1,-1]', () => {
    assert.deepEqual(searchRange([5, 7, 7, 8, 8, 10], 6), [-1, -1]);
  });
  it('example 3: empty array -> [-1,-1]', () => {
    assert.deepEqual(searchRange([], 0), [-1, -1]);
  });
  it('single element', () => {
    assert.deepEqual(searchRange([1], 1), [0, 0]);
  });
  it('whole array is the target', () => {
    assert.deepEqual(searchRange([2, 2], 2), [0, 1]);
  });
  it('target appears once in the middle', () => {
    assert.deepEqual(searchRange([1, 2, 3], 2), [1, 1]);
  });
});
