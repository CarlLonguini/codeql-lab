export function normalizarCodigo(valor) {
  if (typeof valor !== 'string') return null;
  const codigo = valor.trim();
  return /^[0-9]{6}$/.test(codigo) ? codigo : null;
}
