import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizarCodigo } from '../src/codigo.mjs';

test('remove espaços e preserva zeros à esquerda', () => {
  assert.equal(normalizarCodigo(' 000123 '), '000123');
});
test('rejeita letras e códigos com tamanho incorreto', () => {
  for (const valor of ['abc123', '12345', '1234567', '']) {
    assert.equal(normalizarCodigo(valor), null);
  }
});
test('não converte valores que não são texto', () => {
  for (const valor of [123456, null, undefined, {}]) {
    assert.equal(normalizarCodigo(valor), null);
  }
});
