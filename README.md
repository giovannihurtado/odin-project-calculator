# Odin Calculator - Documentation

## Live Demo

🚀 **[View Live Application](https://giovannihurtado.github.io/odin-project-calculator/)**

## Screenshot

![Odin Calculator Screenshot](./screenshots/calculator-project.png)
_The calculator interface showing the clean, modern design with number pad and operation buttons_

## Overview

The Odin Calculator is a web-based calculator application built with HTML, CSS, and JavaScript. It provides basic arithmetic operations with a clean, user-friendly interface.

## Features

- **Basic Arithmetic Operations**: Addition (+), Subtraction (-), Multiplication (\*, x, X), Division (/)
- **Number Input**: Support for integers and decimal numbers
- **Clear Functionality**: All Clear (AC) to reset the calculator
- **Backspace/Delete**: Remove last entered character (←, ⌫, DEL)
- **Equals Operation**: Calculate and display results (=)
- **Real-time Display**: Dynamic display updates as users interact with the calculator

## Core Functions

### Event Handling System

#### `handleButtonClick(e)`

**Purpose**: Central event handler that processes all button clicks and routes them to appropriate functions.

**Parameters**:

- `e` (Event): The click event object

**Functionality**:

- Extracts the button value from the clicked element's text content
- Determines the type of input (number, operator, or special function)
- Routes the input to the appropriate handler function

**Input Classification**:

```javascript
// Numbers and decimal point
if (!isNaN(Number(buttonValue)) || buttonValue === ".") {
  handleNumber(buttonValue);
}

// All Clear function
else if (buttonValue === "AC") {
  clearCalculator();
}

// Backspace/Delete functions
else if (buttonValue === "←" || buttonValue === "⌫" || buttonValue === "DEL") {
  handleBackspace();
}

// Arithmetic operators
else if (["+", "-", "*", "x", "X", "/"].includes(buttonValue)) {
  handleOperator(buttonValue);
}

// Equals operation
else if (buttonValue === "=") {
  handleEquals();
}
```

#### Event Listener Registration

```javascript
buttons.forEach((button) => {
  button.addEventListener("click", handleButtonClick);
  console.log(button); // Debug logging
});
```

**Purpose**: Attaches the main event handler to all calculator buttons.

**Implementation Details**:

- Uses `forEach()` to iterate through all button elements
- Adds a click event listener to each button
- Includes console logging for debugging purposes
- Ensures consistent event handling across all interactive elements

## Supporting Functions

### `handleNumber(value)`

- Processes numeric input and decimal points
- Updates the calculator display
- Manages number formation and decimal point validation

### `clearCalculator()`

- Resets the calculator to its initial state
- Clears all stored values and operations
- Updates the display to show default value

### `handleBackspace()`

- Removes the last entered character
- Supports multiple backspace symbols (←, ⌫, DEL)
- Updates display after character removal

### `handleOperator(operator)`

- Processes arithmetic operators (+, -, \*, /, x, X)
- Manages operation state and operator precedence
- Supports multiple multiplication symbols for user convenience

### `handleEquals()`

- Executes the pending calculation
- Displays the result
- Handles error cases and invalid operations

### `updateDisplay()`

- Refreshes the calculator display
- Called during initialization and after each operation
- Ensures the display reflects the current calculator state

## Initialization

```javascript
// Initialize the display
updateDisplay();
```

The calculator initializes by calling `updateDisplay()` to ensure the display shows the correct initial state when the application loads.

## User Interface Support

### Button Types Supported

- **Numeric Buttons**: 0-9 and decimal point (.)
- **Operator Buttons**: +, -, \*, x, X, /
- **Function Buttons**:
  - AC (All Clear)
  - ←, ⌫, DEL (Backspace/Delete variants)
  - = (Equals)

### Cross-Platform Considerations

- Supports multiple representations for common operations (\*, x, X for multiplication)
- Handles various backspace symbols for different keyboards and devices
- Responsive design works across different screen sizes

## Technical Implementation

### Event-Driven Architecture

The calculator uses a centralized event handling system that:

- Provides consistent behavior across all buttons
- Simplifies maintenance and debugging
- Allows easy addition of new button types
- Maintains clean separation of concerns

### Error Handling

- Input validation for numbers and operators
- Graceful handling of invalid operations
- User-friendly error messages and recovery

### Browser Compatibility

- Uses standard JavaScript DOM APIs
- Compatible with modern web browsers
- No external dependencies required

## Development Notes

### Debugging Features

- Console logging of button elements during initialization
- Centralized event handling for easier debugging
- Clear function separation for unit testing

### Extensibility

The modular design allows for easy extension:

- New operators can be added to the operator array
- Additional button types can be handled in the main switch logic
- Display formatting can be modified in the `updateDisplay()` function

## Usage Instructions

1. **Basic Calculations**: Click number buttons to enter values, then operators, then more numbers, and finally equals
2. **Clear Operations**: Use AC to completely reset the calculator
3. **Corrections**: Use backspace buttons (←, ⌫, DEL) to remove the last entered character
4. **Decimal Numbers**: Click the decimal point (.) button to enter fractional numbers
5. **Multiple Operations**: Chain operations together for complex calculations
