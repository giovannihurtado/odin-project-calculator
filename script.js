// Select the interface elements.
const display = document.querySelector("#display");
const buttons = document.querySelectorAll("button");

// Variables to maintain the calculator's state.
let currentInput = "0";
let operator = null;
let previousInput = "";
let resetDisplay = false;

// --- Basic Operation Functions ---

const add = (num1, num2) => num1 + num2;

const subtract = (num1, num2) => num1 - num2;

const multiply = (num1, num2) => num1 * num2;

const divide = (num1, num2) => {
  if (num2 === 0) {
    return "Error";
  }
  return num1 / num2;
};

// --- Function to perform the operation ---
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
    case "X":
      return multiply(num1, num2);
    case "/":
      return divide(num1, num2);
    default:
      return num2;
  }
};

// --- Handling Click on a Number or Decimal Point ---

const handleNumber = (value) => {
  // If we need to reset display or current input is "0", start fresh
  if (resetDisplay || currentInput === "0") {
    currentInput = value;
    resetDisplay = false;
  } else {
    // Don't allow multiple decimal points
    if (value === "." && currentInput.includes(".")) {
      return;
    }
    currentInput += value;
  }

  updateDisplay();
};

// --- Handling Click on an Operator (+, -, *, /) ---

const handleOperator = (op) => {
  // If there's a pending operation, calculate it first
  if (operator && previousInput && !resetDisplay) {
    const result = operate(operator, previousInput, currentInput);
    currentInput = String(result);
    updateDisplay();
  }

  // Store the current value as the previous number
  previousInput = currentInput;
  // Set the new operator
  operator = op;
  // Mark that the display should be reset for the next number
  resetDisplay = true;
};

// --- Handling Click on the Equals Button (=) ---

const handleEquals = () => {
  // Don't do anything if we don't have an operator and previous input
  if (!operator || !previousInput) {
    return;
  }

  // Perform the final calculation
  const result = operate(operator, previousInput, currentInput);
  currentInput = String(result);

  // Reset the calculator state
  operator = null;
  previousInput = "";
  resetDisplay = true;
  updateDisplay();
};

// --- Handling Click on the AC (All Clear) Button ---
const clearCalculator = () => {
  currentInput = "0";
  previousInput = "";
  operator = null;
  resetDisplay = false;
  updateDisplay();
};

// --- Handling the Backspace Button ---

const handleBackspace = () => {
  // If display needs reset or only one character left, go back to "0"
  if (resetDisplay || currentInput.length <= 1) {
    currentInput = "0";
    resetDisplay = false;
  } else {
    currentInput = currentInput.slice(0, -1);
  }
  updateDisplay();
};

// --- Function to update the display ---
const updateDisplay = () => {
  // Display the current value on the screen
  display.textContent = currentInput;
};

// --- Function to handle all button clicks ---

const handleButtonClick = (e) => {
  const buttonValue = e.target.textContent;

  // Check if it's a number or decimal point
  if (!isNaN(Number(buttonValue)) || buttonValue === ".") {
    handleNumber(buttonValue);
  }
  // Check if it's the clear button
  else if (buttonValue === "AC") {
    clearCalculator();
  }
  // Check if it's a backspace button (multiple possible symbols)
  else if (
    buttonValue === "←" ||
    buttonValue === "⌫" ||
    buttonValue === "DEL"
  ) {
    handleBackspace();
  }
  // Check if it's an operator
  else if (["+", "-", "*", "x", "X", "/"].includes(buttonValue)) {
    handleOperator(buttonValue);
  }
  // Check if it's the equals button
  else if (buttonValue === "=") {
    handleEquals();
  }
};

// --- Add an event listener to EACH button ---

buttons.forEach((button) => {
  button.addEventListener("click", handleButtonClick);
});

// Initialize the display
updateDisplay();
