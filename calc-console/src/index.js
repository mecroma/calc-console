import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { enterNumbers } from './input.js';
import { add } from './add.js';
import { subtract } from './subtract.js';
import { divide } from './divide.js';
import { power } from './power.js';

const rl = readline.createInterface({ input, output });
const state = { a: null, b: null };

function printMenu() {
  console.log('\n=== Калькулятор ===');
  console.log('1. Ввести два числа');
  console.log('2. Выполнить сложение');
  console.log('3. Выполнить вычитание');
  console.log('4. Выполнить деление');
  console.log('5. Возвести число в степень');
  console.log('0. Выход');
}

function run(label, fn) {
  try {
    console.log(`${label} = ${fn(state.a, state.b)}`);
  } catch (err) {
    console.log(`Ошибка: ${err.message}`);
  }
}

async function main() {
  while (true) {
    printMenu();
    const choice = (await rl.question('Ваш выбор: ')).trim();
    if (choice === '0') break;
    if (choice === '1') {
      await enterNumbers(rl, state);
      continue;
    }
    if (!['2', '3', '4', '5'].includes(choice)) {
      console.log('Нет такого пункта меню');
      continue;
    }
    if (state.a === null || state.b === null) {
      console.log('Сначала введите два числа (пункт 1)');
      continue;
    }
    const { a, b } = state;
    if (choice === '2') run(`${a} + ${b}`, add);
    if (choice === '3') run(`${a} - ${b}`, subtract);
    if (choice === '4') run(`${a} / ${b}`, divide);
    if (choice === '5') run(`${a} ^ ${b}`, power);
  }
  rl.close();
  console.log('До свидания!');
}

main();
