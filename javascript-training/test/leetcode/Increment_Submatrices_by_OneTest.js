const chai = require('chai');
const assert = chai.assert;
const { loadSolution } = require('../helpers/loadSolution');
const { rangeAddQueries } = loadSolution('Increment_Submatrices_by_One.js', 'rangeAddQueries');

describe('2536. Increment Submatrices by One', () => {
  it('example 1: n = 3', () => {
    const result = rangeAddQueries(3, [[1, 1, 2, 2], [0, 0, 1, 1]]);
    assert.deepEqual(result, [[1, 1, 0], [1, 2, 1], [0, 1, 1]]);
  });
  it('example 2: n = 2', () => {
    assert.deepEqual(rangeAddQueries(2, [[0, 0, 1, 1]]), [[1, 1], [1, 1]]);
  });
  it('no queries -> matrix of zeros', () => {
    assert.deepEqual(rangeAddQueries(2, []), [[0, 0], [0, 0]]);
  });
});
