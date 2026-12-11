const chai = require('chai');
const assert = chai.assert;
const { loadSolution } = require('../helpers/loadSolution');
const { fromArray, toArray } = require('../helpers/listNode');
const { reverseBetween } = loadSolution('Reverse_Linked_List_II.js', 'reverseBetween');

describe('92. Reverse Linked List II', () => {
  it('example 1: [1,2,3,4,5], left 2, right 4 -> [1,4,3,2,5]', () => {
    assert.deepEqual(toArray(reverseBetween(fromArray([1, 2, 3, 4, 5]), 2, 4)), [1, 4, 3, 2, 5]);
  });
  it('example 2: [5], left 1, right 1 -> [5]', () => {
    assert.deepEqual(toArray(reverseBetween(fromArray([5]), 1, 1)), [5]);
  });
  it('reverses the whole list: [3,5], left 1, right 2 -> [5,3]', () => {
    assert.deepEqual(toArray(reverseBetween(fromArray([3, 5]), 1, 2)), [5, 3]);
  });
  it('reverses from the head: [1,2,3,4,5], left 1, right 3 -> [3,2,1,4,5]', () => {
    assert.deepEqual(toArray(reverseBetween(fromArray([1, 2, 3, 4, 5]), 1, 3)), [3, 2, 1, 4, 5]);
  });
  it('reverses up to the tail: [1,2,3,4,5], left 3, right 5 -> [1,2,5,4,3]', () => {
    assert.deepEqual(toArray(reverseBetween(fromArray([1, 2, 3, 4, 5]), 3, 5)), [1, 2, 5, 4, 3]);
  });
});
