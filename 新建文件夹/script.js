const displayScreen = document.querySelector('.display-screen');
const numberButtons = document.querySelectorAll('.btn-number');
const operatorButtons = document.querySelectorAll('.btn-operator');
const clearButton = document.querySelector('.btn-clear');
const equalsButtons = document.querySelectorAll('.btn-equals');

let currentValue = '';
let previousValue = '';
let operation = null;

function updateDisplay() {
    displayScreen.textContent = currentValue || '0';
}

function clearDisplay() {
    currentValue = '';
    previousValue = '';
    operation = null;
    updateDisplay();
}

function appendNumber(number) {
    if (number === '.' && currentValue.includes('.')) return;
    currentValue += number;
    updateDisplay();
}

function setOperation(op) {
    if (currentValue === '') return;
    if (previousValue !== '') {
        calculate();
    }
    operation = op;
    previousValue = currentValue;
    currentValue = '';
}

function calculate() {
    let result;
    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);
    
    if (isNaN(prev) || isNaN(current)) return;
    
    switch (operation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                displayScreen.textContent = 'Error';
                setTimeout(clearDisplay, 1500);
                return;
            }
            result = prev / current;
            break;
        case '%':
            result = prev % current;
            break;
        default:
            return;
    }
    
    currentValue = result.toString();
    operation = null;
    previousValue = '';
    updateDisplay();
}

numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        appendNumber(button.textContent);
    });
});

operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        setOperation(button.textContent);
    });
});

equalsButtons.forEach(button => {
    button.addEventListener('click', calculate);
});

clearButton.addEventListener('click', clearDisplay);

updateDisplay();