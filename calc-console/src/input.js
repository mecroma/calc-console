async function askNumber(rl, label) {
  while (true) {
    const text = (await rl.question(label)).trim().replace(',', '.');
    const value = Number(text);
    if (text !== '' && Number.isFinite(value)) return value;
    console.log('Это не число, попробуйте ещё раз');
  }
}

export async function enterNumbers(rl, state) {
  state.a = await askNumber(rl, 'Введите первое число: ');
  state.b = await askNumber(rl, 'Введите второе число: ');
  console.log(`Числа сохранены: a = ${state.a}, b = ${state.b}`);
}
