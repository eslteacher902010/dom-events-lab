/*-------------------------------- Constants --------------------------------*/
const OPERATORS = ['+', '-', '*', '/'];
const CLEAR_KEY = 'C';
const EQUALS_KEY = '=';

/*-------------------------------- Variables --------------------------------*/
let currentInput = "";
let firstOperand = null;
let operation = null;
let shouldResetInput = false; // this says start fresh with another number

/*------------------------ Cached Element References ------------------------*/
const display = document.querySelector('.display'); // single element for display
const buttons = document.querySelectorAll('.button');

/*----------------------------- Event Listeners -----------------------------*/
document.querySelectorAll('.button').forEach(function (button) {
  button.addEventListener('click', calculate);
});

/*-------------------------------- Functions --------------------------------*/
const getUserInput = (event) => {
  userInput = event.target.innerText; // "C", "7", "+"
  userClasses = event.target.classList; // ["button", "number"]
};

function calculate(event) {
  getUserInput(event); // logs what user typed
  
  // this bombed before because clear was getting in the way
  if (userInput === 'C') {
    clearScreen();
    return; // stop!!!
  }

  doMath(); // does the math
  render(); // renders result message back to the user
}

const clearScreen = () => {
  currentInput = "";
  firstOperand = null;
  operation = null;
  shouldResetInput = false;
  display.innerText = currentInput;
};

const doMath = () => {
  // Handle numbers
  if (userClasses.contains('number')) {
    if (shouldResetInput) {
      currentInput = userInput;
      shouldResetInput = false;
    } else if (currentInput === "0") {
      currentInput = userInput;
    } else {
      currentInput += userInput;
    }
  }

  // Handle operators (except equals)
  else if (userClasses.contains('operator') && userInput !== '=') {
    firstOperand = Number(currentInput);
    operation = userInput;
    shouldResetInput = true;
  }

  // Handle equals
  else if (userInput === '=') {
    const secondOperand = Number(currentInput);
    if (operation === '+') currentInput = firstOperand + secondOperand;
    if (operation === '-') currentInput = firstOperand - secondOperand;
    if (operation === '*') currentInput = firstOperand * secondOperand;
    if (operation === '/') currentInput = firstOperand / secondOperand;
  }
};

const render = () => {
  display.textContent = currentInput;
};
