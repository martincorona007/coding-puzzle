const chai = require('chai');
const assert = chai.assert;
const { loadSolution } = require('../helpers/loadSolution');
const { validPalindrome } = loadSolution('Valid_Palindrome_2.js', 'validPalindrome');

describe('680. Valid Palindrome II', () => {
  it('example 1: "aba" -> true', () => {
    assert.isTrue(validPalindrome('aba'));
  });
  it('example 2: "abca" -> true (delete "c" or "b")', () => {
    assert.isTrue(validPalindrome('abca'));
  });
  it('example 3: "abc" -> false', () => {
    assert.isFalse(validPalindrome('abc'));
  });
  it('"deeee" -> true (delete the "d")', () => {
    assert.isTrue(validPalindrome('deeee'));
  });
});
