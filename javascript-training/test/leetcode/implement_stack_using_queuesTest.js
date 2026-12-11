const chai = require('chai');
const assert = chai.assert;
const { loadSolution } = require('../helpers/loadSolution');
const { MyStack } = loadSolution('implement_stack_using_queues.js', 'MyStack');

describe('225. Implement Stack using Queues', () => {
  it('example 1: push, push, top, pop, empty', () => {
    const stack = new MyStack();
    stack.push(1);
    stack.push(2);
    assert.strictEqual(stack.top(), 2);
    assert.strictEqual(stack.pop(), 2);
    assert.isFalse(stack.empty());
  });
  it('a new stack is empty', () => {
    assert.isTrue(new MyStack().empty());
  });
  it('removes elements in last-in-first-out order', () => {
    const stack = new MyStack();
    [1, 2, 3].forEach((n) => stack.push(n));
    assert.deepEqual([stack.pop(), stack.pop(), stack.pop()], [3, 2, 1]);
    assert.isTrue(stack.empty());
  });
});
