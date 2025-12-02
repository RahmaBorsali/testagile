const { additionner } = require('../src/calculatrice');

test('additionner 2 + 3 = 5', () => {
  const resultat = additionner(2, 3);
  expect(resultat).toBe(5);
});
