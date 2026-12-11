const chai = require('chai');
const assert = chai.assert;
const { loadSolution } = require('../helpers/loadSolution');
const { backspaceCompare } = loadSolution('Backspace_String_Compare.js', 'backspaceCompare');

describe('844. Backspace String Compare', () => {
  it('example 1: "ab#c" and "ad#c" -> true', () => {
    assert.isTrue(backspaceCompare('ab#c', 'ad#c'));
  });
  it('example 2: "ab##" and "c#d#" -> true', () => {
    assert.isTrue(backspaceCompare('ab##', 'c#d#'));
  });
  it('example 3: "a#c" and "b" -> false', () => {
    assert.isFalse(backspaceCompare('a#c', 'b'));
  });
  it('backspace on an empty string does nothing: "y#fo##f" and "y#f#o##f" -> true', () => {
    assert.isTrue(backspaceCompare('y#fo##f', 'y#f#o##f'));
  });
  it('"a" and "a#" -> false', () => {
    assert.isFalse(backspaceCompare('a', 'a#'));
  });
});
