const chai = require('chai');
const assert = chai.assert;
const { multiply } = require('../../src/codewars/Multiply');

describe("Tests", () => {
  it("test", () => {
    assert.strictEqual(multiply(2, 3), 6);
  });
});