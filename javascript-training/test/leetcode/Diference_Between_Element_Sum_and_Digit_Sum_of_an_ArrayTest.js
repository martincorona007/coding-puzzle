const chai = require('chai');
const assert = chai.assert;
const { loadSolution } = require('../helpers/loadSolution');
const { differenceOfSum } = loadSolution('Diference_Between_Element_Sum_and_Digit_Sum_of_an_Array.js', 'differenceOfSum');

describe('2535. Difference Between Element Sum and Digit Sum of an Array', () => {
  it('example 1: [1,15,6,3] -> 9', () => {
    assert.strictEqual(differenceOfSum([1, 15, 6, 3]), 9);
  });
  it('example 2: [1,2,3,4] -> 0', () => {
    assert.strictEqual(differenceOfSum([1, 2, 3, 4]), 0);
  });
  it('three digit number: [999] -> 972', () => {
    assert.strictEqual(differenceOfSum([999]), 972);
  });
  it('numbers with zeros: [10,100] -> 108', () => {
    assert.strictEqual(differenceOfSum([10, 100]), 108);
  });
});
