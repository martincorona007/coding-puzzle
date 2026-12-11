const chai = require('chai');
const assert = chai.assert;
const { loadSolution } = require('../helpers/loadSolution');
const { missingNumber } = loadSolution('missing_number.js', 'missingNumber');

describe('268. Missing Number', () => {
  it('example 1: [3,0,1] -> 2', () => {
    assert.strictEqual(missingNumber([3, 0, 1]), 2);
  });
  it('example 2: [0,1] -> 2', () => {
    assert.strictEqual(missingNumber([0, 1]), 2);
  });
  it('example 3: [9,6,4,2,3,5,7,0,1] -> 8', () => {
    assert.strictEqual(missingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1]), 8);
  });
  it('missing 0: [1] -> 0', () => {
    assert.strictEqual(missingNumber([1]), 0);
  });
});
