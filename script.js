// Get Elements HTML
const display = document.querySelector("#display");
const buttons = document.querySelectorAll("button");

// Variables de estado
let displayValue = "0";
let firstOperand = null;
let operator = null;
let isWaitingForSecondOperand = false;

// functions for all of the basic math operators

const add = (num1, num2) => num1 + num2;

const subtract = (num1, num2) => num1 - num2;

const multiply = (num1, num2) => num1 * num2;

const divide = (num1, num2) => {
  if (num2 === 0) {
    return "!Error¡";
  }
  return num1 / num2;
};

const operate = (op, num1, num2) => {
  num1 = Number(num1);
  num2 = Number(num2);

  switch (op) {
    case "+":
      return add(num1, num2);
    case "-":
      return subtract(num1, num2);
    case "*":
    case "x":
      return multiply(num1, num2);
    case "/":
      return divide(num1, num2);

    default:
      return num2;
  }
};
