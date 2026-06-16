const { calculator } = require('./rumus.js');
const readline = require('readline');

const inputUser = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

inputUser.question('Masukkan number pertama: ', (num1) => {
  inputUser.question('Masukkan number kedua: ', (num2) => {
    inputUser.question(
      'Masukkan operator (+, -, *, /): ',
      (operator) => {
        const result = calculator(
          parseFloat(num1),
          parseFloat(num2),
          operator
        );

        console.log(`Hasil: ${result}`);

        inputUser.close();
      }
    );
  });
});