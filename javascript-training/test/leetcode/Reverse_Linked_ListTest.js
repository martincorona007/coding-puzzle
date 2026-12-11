const chai = require('chai');
const assert = chai.assert;
const { loadSolution } = require('../helpers/loadSolution');
const { fromArray, toArray } = require('../helpers/listNode');
const { reverseList } = loadSolution('Reverse_Linked_List.js', 'reverseList');

describe('206. Reverse Linked List', () => {
  it('example 1: [1,2,3,4,5] -> [5,4,3,2,1]', () => {
    assert.deepEqual(toArray(reverseList(fromArray([1, 2, 3, 4, 5]))), [5, 4, 3, 2, 1]);
  });
  it('example 2: [1,2] -> [2,1]', () => {
    assert.deepEqual(toArray(reverseList(fromArray([1, 2]))), [2, 1]);
  });
  it('example 3: empty list -> empty list', () => {
    assert.isNull(reverseList(null));
  });
  it('single node stays the same', () => {
    assert.deepEqual(toArray(reverseList(fromArray([7]))), [7]);
  });
});
