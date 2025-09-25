const { add, isEven } = require('../src/index');

test('add adds correctly', () => {
  expect(add(2, 3)).toBe(5);
});

test('isEven works', () => {
  expect(isEven(2)).toBe(true);
  expect(isEven(3)).toBe(false);
});
