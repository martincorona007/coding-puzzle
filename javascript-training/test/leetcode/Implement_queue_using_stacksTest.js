const chai = require('chai');
const assert = chai.assert;
const { loadSolution } = require('../helpers/loadSolution');
const { MyQueue } = loadSolution('Implement_queue_using_stacks.js', 'MyQueue');

describe('232. Implement Queue using Stacks', () => {
  it('example 1: push, push, peek, pop, empty', () => {
    const queue = new MyQueue();
    queue.push(1);
    queue.push(2);
    assert.strictEqual(queue.peek(), 1);
    assert.strictEqual(queue.pop(), 1);
    assert.isFalse(queue.empty());
  });
  it('a new queue is empty', () => {
    assert.isTrue(new MyQueue().empty());
  });
  it('removes elements in first-in-first-out order', () => {
    const queue = new MyQueue();
    [1, 2, 3].forEach((n) => queue.push(n));
    assert.deepEqual([queue.pop(), queue.pop(), queue.pop()], [1, 2, 3]);
    assert.isTrue(queue.empty());
  });
});
