const buttons = document.querySelectorAll('.inner-list');
const result = document.getElementById('result');

let justCalculated = false;

buttons.forEach(button => {
    button.addEventListener('click', () => {

        const value = button.textContent;
        const lastChar = result.value.slice(-1);

        const operators = ["+", "-", "×", "÷", "%"];

        if (!isNaN(value)) {

            if (justCalculated) {
                result.value = value;
                justCalculated = false;
            } else if (result.value === "0") {
                result.value = value;
            } else {
                result.value += value;
            }

        } else if (value === ".") {

            let parts = result.value.split(/[\+\-\×\÷\%]/);
            let currentNumber = parts[parts.length - 1];

            if (currentNumber.includes(".")) return;

            result.value += ".";

        } else if (operators.includes(value)) {

            if (result.value === "0") return;

            if (operators.includes(lastChar)) {
                result.value = result.value.slice(0, -1);
            }

            justCalculated = false;
            result.value += value;

        } else if (value === "=") {

            try {

                const binaryOperators = ["+", "-", "×", "÷"];

                if (binaryOperators.includes(lastChar)) {
                    result.value = result.value.slice(0, -1);
                }
                const tokens = tokenize(result.value);
                const rpn = toRPN(tokens);
                const answer = evaluateRPN(rpn);

                result.value = answer;
                justCalculated = true;
            } catch {
                result.value = "Error";
            }
        } else if (value === "C") {
            result.value = "0";
        } else if (value === "AC") {
            result.value = "0";
            justCalculated = false;
        }
    });
});

function tokenize(expression) {
    return expression.match(/\d+(\.\d+)?|[+\-×÷%]/g);
}

function precedence(operator) {
    if (operator === "+" || operator === "-") return 1;
    if (operator === "×" || operator === "÷") return 2;
    if (operator === "%") return 3;
    return 0;
}

function toRPN(tokens) {
    const output = [];
    const operators = [];

    tokens.forEach(token => {
        if (!isNaN(token)) {
            output.push(token);
        } else {
            while (
                operators.length &&
                precedence(operators[operators.length - 1]) >= precedence(token)
            ) {
                output.push(operators.pop());
            }
            operators.push(token);
        }
    });

    while (operators.length) {
        output.push(operators.pop());
    }

    return output;
}

function evaluateRPN(rpn) {
    const stack = [];

    rpn.forEach(token => {
        if (!isNaN(token)) {
            stack.push(parseFloat(token));
            return;
        }

        if (token === "%") {
            if (stack.length < 1) throw new Error("Invalid expression");
            const value = stack.pop();
            stack.push(value * 0.01);
            return;
        }

        if (stack.length < 2) throw new Error("Invalid expression");

        const b = stack.pop();
        const a = stack.pop();

        switch (token) {
            case "+":
                stack.push(a + b);
                break;
            case "-":
                stack.push(a - b);
                break;
            case "×":
                stack.push(a * b);
                break;
            case "÷":
                if (b === 0) throw new Error("Divide by zero");
                stack.push(a / b);
                break;
        }
    });

    return stack[0];
}