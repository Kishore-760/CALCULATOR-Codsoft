// Get display element
const display = document.getElementById('display');

// Append number to display
function appendNumber(num) {
    // Prevent multiple decimal points
    if (num === '.' && display.value.includes('.')) {
        return;
    }
    
    // Clear default placeholder if display shows "0"
    if (display.value === '0' && num !== '.') {
        display.value = num;
    } else {
        display.value += num;
    }
}

// Append operator to display
function appendOperator(operator) {
    const lastChar = display.value[display.value.length - 1];
    
    // Prevent multiple operators in a row
    if (['+', '-', '×', '÷', '*', '/'].includes(lastChar)) {
        return;
    }
    
    // Prevent operator at the beginning (except negative sign)
    if (display.value === '' && operator !== '-') {
        return;
    }
    
    // Convert display operators to standard operators for calculation
    let displayOperator = operator;
    if (operator === '÷') {
        displayOperator = '/';
    } else if (operator === '×') {
        displayOperator = '*';
    } else if (operator === '−') {
        displayOperator = '-';
    }
    
    display.value += displayOperator;
}

// Clear display
function clearDisplay() {
    display.value = '0';
}

// Delete last character
function deleteLastChar() {
    if (display.value.length > 1) {
        display.value = display.value.slice(0, -1);
    } else {
        display.value = '0';
    }
}

// Calculate result
function calculateResult() {
    try {
        // Get the expression from display
        let expression = display.value;
        
        // Check if expression is empty or incomplete
        if (expression === '' || expression === '0') {
            return;
        }
        
        // Check if expression ends with an operator
        const lastChar = expression[expression.length - 1];
        if (['+', '-', '×', '÷', '*', '/'].includes(lastChar)) {
            alert('Incomplete expression');
            return;
        }
        
        // Evaluate the expression
        const result = eval(expression);
        
        // Handle division by zero
        if (!isFinite(result)) {
            display.value = 'Error';
            return;
        }
        
        // Display result with limited decimal places
        display.value = parseFloat(result.toFixed(10));
        
    } catch (error) {
        display.value = 'Error';
        console.error('Calculation error:', error);
    }
}

// Allow keyboard input
document.addEventListener('keydown', (event) => {
    const key = event.key;
    
    // Handle number keys
    if (key >= '0' && key <= '9') {
        appendNumber(key);
    }
    // Handle decimal point
    else if (key === '.') {
        appendNumber('.');
    }
    // Handle operators
    else if (key === '+') {
        appendOperator('+');
    }
    else if (key === '-') {
        appendOperator('-');
    }
    else if (key === '*') {
        appendOperator('×');
    }
    else if (key === '/') {
        event.preventDefault();
        appendOperator('÷');
    }
    // Handle equals
    else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculateResult();
    }
    // Handle backspace
    else if (key === 'Backspace') {
        event.preventDefault();
        deleteLastChar();
    }
    // Handle clear (Escape key)
    else if (key === 'Escape') {
        clearDisplay();
    }
});

// Initialize display
display.value = '0';
