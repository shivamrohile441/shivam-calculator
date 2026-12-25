let firstNumber = 0;
let operator = "";
let waitingForSecondNumber = false;

const screen = document.getElementById("screen");
const expression = document.getElementById("expression");

// Show operator symbol
function symbol(op) {
    return {"/": "÷", "*": "×", "-": "-", "+": "+"}[op];
}

// Highlight selected operator
function highlight(op) {
    document.querySelectorAll(".operator").forEach(function(btn) {
        btn.classList.toggle("active", btn.dataset.op === op);
    });
}

// Enter number
function enterNumber(digit) {
    if (waitingForSecondNumber) {
        screen.value = digit === "." ? "0." : digit;
        waitingForSecondNumber = false;
    } else {
        if (digit === "." && screen.value.includes(".")) return;

        screen.value =
            (screen.value === "0" && digit !== ".")
            ? digit
            : screen.value + digit;
    }
}

// Choose operator
function chooseOperator(selectedOperator) {
    if (operator !== "" && !waitingForSecondNumber) {
        calculate();
    }

    firstNumber = Number(screen.value) || 0;
    operator = selectedOperator;
    waitingForSecondNumber = true;

    expression.innerText =
        firstNumber + " " + symbol(operator);

    highlight(operator);
}

// Calculate result
function calculate() {
    if (operator === "" || waitingForSecondNumber) return;

    const secondNumber = Number(screen.value);
    let result;

    if (operator === "/" && secondNumber === 0) {
        expression.innerText = firstNumber + " ÷ 0";
        screen.value = "Cannot divide by zero";
        resetState();
        return;
    }

    switch (operator) {
        case "+":
            result = firstNumber + secondNumber;
            break;
        case "-":
            result = firstNumber - secondNumber;
            break;
        case "*":
            result = firstNumber * secondNumber;
            break;
        case "/":
            result = firstNumber / secondNumber;
            break;
        default:
            result = secondNumber;
    }

    expression.innerText =
        firstNumber + " " + symbol(operator) +
        " " + secondNumber + " =";

    screen.value = String(Number(result.toFixed(8)));

    resetState();
}

// Backspace
function backspace() {
    if (waitingForSecondNumber) return;

    screen.value = screen.value.length > 1
        ? screen.value.slice(0, -1)
        : "0";
}

// Reset state
function resetState() {
    firstNumber = 0;
    operator = "";
    waitingForSecondNumber = true;
    highlight("");
}

// Clear all
function clearAll() {
    screen.value = "0";
    expression.innerText = "";
    resetState();
    waitingForSecondNumber = false;
}