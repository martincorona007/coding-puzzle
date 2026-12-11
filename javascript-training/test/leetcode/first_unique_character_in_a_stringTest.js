const chai = require('chai');
const assert = chai.assert;
const { loadSolution } = require('../helpers/loadSolution');
const { firstUniqChar } = loadSolution('first_unique_character_in_a_string.js', 'firstUniqChar');

describe('387. First Unique Character in a String', () => {
  it('example 1: "leetcode" -> 0', () => {
    assert.strictEqual(firstUniqChar('leetcode'), 0);
  });
  it('example 2: "loveleetcode" -> 2', () => {
    assert.strictEqual(firstUniqChar('loveleetcode'), 2);
  });
  it('example 3: "aabb" -> -1', () => {
    assert.strictEqual(firstUniqChar('aabb'), -1);
  });
  it('single character', () => {
    assert.strictEqual(firstUniqChar('z'), 0);
  });
});
