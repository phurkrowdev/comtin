const input = document.getElementById('input');
const output = document.getElementById('output');
const zero = document.getElementById('zero');
const one = document.getElementById('one');
const two = document.getElementById('two');
const three = document.getElementById('three');
const four = document.getElementById('four');
const five = document.getElementById('five');
const six = document.getElementById('six');
const seven = document.getElementById('seven');
const eight = document.getElementById('eight');
const nine = document.getElementById('nine');
const decimal = document.getElementById('decimal');
const clear = document.getElementById('clear');
const memory = document.getElementById('memory');
const deleteBut = document.getElementById('deleteBut');
const equalBut = document.getElementById('equalBut');
const addBut = document.getElementById('addBut');
const subtractBut = document.getElementById('subtractBut');
const multiplyBut = document.getElementById('multiplyBut');
const divideBut = document.getElementById('divideBut');
let dp = [];
let num1;
let num2;
let operator;
let mem;
zero.addEventListener('click', butPush);
one.addEventListener('click', butPush);
two.addEventListener('click', butPush);
three.addEventListener('click', butPush);
four.addEventListener('click', butPush);
five.addEventListener('click', butPush);
six.addEventListener('click', butPush);
seven.addEventListener('click', butPush);
eight.addEventListener('click', butPush);
nine.addEventListener('click', butPush);
decimal.addEventListener('click', butPush);
deleteBut.addEventListener('click', (e) => {
  dp.pop();
  input.value = dp.join('');
});
clear.addEventListener('click', (e) => {
  clearAll();
});
memory.addEventListener('click', (e) => {
  input.value = mem;
  dp = [mem];
  num1 = '';
  num2 = '';
  output.value = '';
});
equalBut.addEventListener('click', (e) => {
  num2 = +input.value;
  output.value = `${num1} ${operator} ${num2} = ${calculator(
    num1,
    num2,
    operator
  )}`;
  mem = calculator(num1, num2, operator);
  input.value = '';
});
addBut.addEventListener('click', (e) => {
    operatorPush(e);
});
subtractBut.addEventListener('click', (e) => {
    operatorPush(e);
  });
divideBut.addEventListener('click', (e) => {
    operatorPush(e);
  });
multiplyBut.addEventListener('click', (e) => {
  operatorPush(e);
});
function calculator(num1, num2, operator) {
  switch (operator) {
    case '+':
      return num1 + num2;
      break;
    case '-':
      return num1 - num2;
      break;
    case '*':
      return num1 * num2;
      break;
    case '/':
      return num1 / num2;
      break;
    default:
      return 'ERR0R';
  }
}
function clearAll() {
  input.value = '';
  output.value = '';
  num1 = '';
  num2 = '';
  dp = [];
  mem = '';
}
function butPush(e) {
  dp.push(e.target.value);
  input.value = dp.join('');
}
function operatorPush(e) {
  if (output.value !== '') {
    clearAll();
  } else {
    operator = e.target.value;
    num1 = +input.value;
    dp.push(e.target.value);
    input.value = '';
    output.value += dp.join('');
    dp = [];
}}
