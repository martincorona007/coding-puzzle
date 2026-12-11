const chai = require('chai');
const assert = chai.assert;
const { loadSolution } = require('../helpers/loadSolution');
const { lengthOfLongestSubstring } = loadSolution('longest_substring_without_repeating_characters.js', 'lengthOfLongestSubstring');

describe('3. Longest Substring Without Repeating Characters', () => {
  it('example 1: "abcabcbb" -> 3', () => {
    assert.strictEqual(lengthOfLongestSubstring('abcabcbb'), 3);
  });
  it('example 2: "bbbbb" -> 1', () => {
    assert.strictEqual(lengthOfLongestSubstring('bbbbb'), 1);
  });
  it('example 3: "pwwkew" -> 3', () => {
    assert.strictEqual(lengthOfLongestSubstring('pwwkew'), 3);
  });
  it('empty string -> 0', () => {
    assert.strictEqual(lengthOfLongestSubstring(''), 0);
  });
  it('"dvdf" -> 3', () => {
    assert.strictEqual(lengthOfLongestSubstring('dvdf'), 3);
  });
  it('"abba" -> 2', () => {
    assert.strictEqual(lengthOfLongestSubstring('abba'), 2);
  });
});
