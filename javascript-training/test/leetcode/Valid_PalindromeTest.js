const chai = require('chai');
const assert = chai.assert;
const { loadSolution } = require('../helpers/loadSolution');
const { isPalindrome } = loadSolution('Valid_Palindrome.js', 'isPalindrome');

describe('125. Valid Palindrome', () => {
  it('example 1: "A man, a plan, a canal: Panama" -> true', () => {
    assert.isTrue(isPalindrome('A man, a plan, a canal: Panama'));
  });
  it('example 2: "race a car" -> false', () => {
    assert.isFalse(isPalindrome('race a car'));
  });
  it('example 3: " " (nothing left after cleaning) -> true', () => {
    assert.isTrue(isPalindrome(' '));
  });
  it('digits count as characters: "0P" -> false', () => {
    assert.isFalse(isPalindrome('0P'));
  });
});
