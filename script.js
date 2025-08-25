/*
Assignment

1. Your calculator is going to contain functions for all of the basic math operators you typically find on calculators, so start by creating functions for the following items and testing them in your browser’s console:
    - add
    - subtract
    - multiply
    - divide
*/
// add

function add(a, b) {
    const n1 = Number(a);
    const n2 = Number(b);
    return n1 + n2;
}

// subtract

function subtract(a, b) {
    const n1 = Number(a);
    const n2 = Number(b);
    return n1 - n2;
}

// multiply

function multiply(a, b) {
    const n1 = Number(a);
    const n2 = Number(b);
    return n1 * n2;
}

// divide

function divide(a, b) {
    const n1 = Number(a);
    const n2 = Number(b);

    // guard: avoid dividing by zero
    if (n2 === 0) {
        console.warn('divide(): division by zero — returning NaN');
        return NaN;
    }
    return n1 / n2;
}

// console.log(add(2, 5));
// console.log(add('e', 5));
// console.log(subtract(2, 5));
// console.log(multiply(2, 5));
// console.log(divide(2, 5));
// console.log(divide(0, 5));
// console.log(divide(2, 0));
// console.log(divide(0, 0));

/* 2. A calculator operation will consist of a number, an operator, and another number. For example, 3 + 5. Create three variables, one for each part of the operation. You’ll use these variables to update your display later. */

let firstOperand = null;
let currentOperator = null;


// 3. Create a new function operate that takes an operator and two numbers and then calls one of the above functions on the numbers.

function operate(operator, a, b) {
    switch (operator) {
        case '+':                    // return → ends the function completely (no break needed).
            return add(a, b);        // break → only ends the switch block, not the function.
        case '-':
            return subtract(a, b);
        case '*':
            return multiply(a, b);
        case '/':
            return divide(a, b);
        default:
            console.error('Unknown operator:', operator);
            return NaN;
    }
}


// 4. HTML

/*
5. Create the functions that populate the display when you click the digit buttons. You should store the content of the display (the number) in a variable for use in the next step.
*/

// Select the display element
const display = document.querySelector('.display');

// Select all number buttons (including 0)
const numberButtons = document.querySelectorAll('button:not(.operator):not(.clear):not(.eraser):not(.enter)');

// Current content of display (as string)
let displayValue = '0'; // empty initially
display.textContent = displayValue

numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        const buttonValue = button.textContent;

        if (buttonValue === '.') {
            if (!displayValue.includes('.')) {
                displayValue = displayValue === "0" ? "0." : displayValue + ".";
            }                                // else: ignore extra dot
        } else if (displayValue === "0") {
            displayValue = buttonValue;  // append digit
       
        } else {
            displayValue += buttonValue;
        }

        // Update the on-screen display every click
        display.textContent = displayValue;
    });
});


/*
6. Make the calculator work! You’ll need to store the first and second numbers input by the user and then operate() on them when the user presses the = button, according to the operator that was selected between the numbers.
    * You should already have the code that can populate the display, so once operate has been called, update the display with the result of the operation.
    * This is the hardest part of the project. You need to figure out how to store all the values and call the operate function with them. Don’t feel bad if it takes you a while to figure out the logic.
*/

// Handler operators


const operatorButtons = document.querySelectorAll('.operator');
operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        const newOperator = button.textContent;

        if (firstOperand === null) {
            // First time pressing an operator
            firstOperand = parseFloat(displayValue);
        } else if (currentOperator) {
            const secondOperand = parseFloat(displayValue);
            const result = operate(currentOperator, firstOperand, secondOperand)
            displayValue = String(result);
            display.textContent = displayValue;
            firstOperand = result;
        }
        
        currentOperator = newOperator;
        displayValue = '0';

        console.log(firstOperand);
        console.log(currentOperator);
    });
});

// Handle equels
const equalsButton = document.querySelector('.enter');
equalsButton.addEventListener('click', () => {
    if (currentOperator === null || firstOperand === null) return;

    const secondOperand = parseFloat(displayValue);
    const result = operate(currentOperator, firstOperand, secondOperand);

    displayValue = String(result);
    display.textContent = displayValue;

    // Reset for next operation
    firstOperand = null;
    currentOperator = null;
})


/*
7. Gotchas: watch out for and fix these bugs if they show up in your code:
    * Your calculator should not evaluate more than a single pair of numbers at a time. For example, this is how your calculator should function:
        1. Enter a number (12).
        2. Enter an operator (+).
        3. Enter a second number (7).
        4. Enter a second operator (-). At this point, it should evaluate the initial pair of numbers (12 + 7), then display the result (19).
        5. Enter another number (1).
        6. Enter another operator or equals sign (=). At this point, it should use the previous result (19) as the first number, the operator (-), and the new number (1) to calculate the new equation 19 - 1. You should see the result (18) on the display.
        * To see what this looks like in action, feel free to input the equation we just explained 12 + 7 - 1 = into this online calculator.

    * You should round answers with long decimals so that they don’t overflow the display.
    
    * Pressing = before entering all of the numbers or an operator could cause problems!
    
    * Pressing “clear” should wipe out any existing data. Make sure the user is really starting fresh after pressing “clear”.

    * Display a snarky error message if the user tries to divide by 0… and don’t let it crash your calculator!
    
    * Make sure that your calculator only runs an operation when supplied with two numbers and an operator by the user. Example: you enter a number (2), followed by an operator button (+). You press the operator button (+) a second consecutive time. Your calculator should not evaluate this as (2 + 2) and should not display the result (4). If consecutive operator buttons are pressed, your calculator should not run any evaluations, it should only take the last operator entered to be used for the next operation.
    
    * When a result is displayed, pressing a new digit should clear the result and start a new calculation instead of appending the digit to the existing result. Check whether this is the case on your calculator!
*/

// Handle Clear
const clearButton = document.querySelector('.clear');
clearButton.addEventListener('click', () => {
    displayValue = '0';
    firstOperand = null;
    currentOperator = null;
    display.textContent = displayValue;
});

/*
Extra credit

    * Users can get floating point numbers if they do the math required to get one, but they can’t type them in yet. Add a . button and let users input decimals! Make sure you don’t let them type more than one though, like: 12.3.56.5. Disable the . button if there’s already a decimal separator in the display.

    * Add a “backspace” button, so the user can undo their last input if they click the wrong number.

    * Add keyboard support!
*/

// Eraser button 
const eraserButton = document.querySelector('.eraser');
eraserButton.addEventListener('click', () => {
    // Remove the last character
    displayValue = displayValue.slice(0, -1);

    // If nothing left, reset to "0"
    if (displayValue === '') {
        displayValue = '0';
    }

    // Update screen
    display.textContent = displayValue;
})