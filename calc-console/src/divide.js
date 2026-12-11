export function divide(a, b) {
  if (b === 0) {
    throw new Error('деление на ноль невозможно');
  }
  return a / b;
}
