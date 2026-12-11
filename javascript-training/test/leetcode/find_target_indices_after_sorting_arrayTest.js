const chai = require('chai');
const assert = chai.assert;
const { loadSolution } = require('../helpers/loadSolution');
const { targetIndices } = loadSolution('find_target_indices_after_sorting_array.js', 'targetIndices');

describe('2089. Find Target Indices After Sorting Array', () => {
  it('example 1: [1,2,5,2,3], 2 -> [1,2]', () => {
    assert.deepEqual(targetIndices([1, 2, 5, 2, 3], 2), [1, 2]);
  });
  it('example 2: [1,2,5,2,3], 3 -> [3]', () => {
    assert.deepEqual(targetIndices([1, 2, 5, 2, 3], 3), [3]);
  });
  it('example 3: [1,2,5,2,3], 5 -> [4]', () => {
    assert.deepEqual(targetIndices([1, 2, 5, 2, 3], 5), [4]);
  });
  it('target not in the array -> []', () => {
    assert.deepEqual(targetIndices([1, 2, 5, 2, 3], 4), []);
  });
});
