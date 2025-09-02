// Get Elements HTML
const display = document.querySelector("#display");
const buttons = document.querySelectorAll("button");

// Variables de estado
let currentInput = "0";
let operator = null;
let previousInput = "";
let resetDisplay = false;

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

const handleNumber = (value) => {
  if (resetDisplay || currentInput === 0) {
    currentInput = value;
    resetDisplay = false;
  } else {
    if (value === "." && currentInput.includes(".")) {
      return;
    }
    currentInput += value;
  }
  updateDisplay();
};

const handleOperator = (op) => {
  // Si ya hay un operador pendiente y datos para calcular
  if (operator && previousInput && !resetDisplay) {
    const result = operate(operator, previousInput, currentInput);
    currentInput = String(result);
    updateDisplay();
  }
  
  // Guardar el valor actual como valor anterior
  previousInput = currentInput;
  
  // Establecer el nuevo operador
  operator = op;
  
  // Marcar que se debe reiniciar la pantalla para el próximo número
  resetDisplay = true;
};

const handleEquals = () => {
  if (!operator || !previousInput) {
    return;
  }

  // Realizamos el cálculo final
  //   currentInput = operate(operator, previousInput, currentInput);
  const result = operate(operator, previousInput, currentInput);
  currentInput = String(result);

  operator = null;
  previousInput = "";
  resetDisplay = true;
  updateDisplay();
};
