const buttons = document.querySelectorAll('.inner-list');
const result = document.getElementById('result');

let justCalculated = false;
let lastOperator = "";
let lastNumber = "";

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

            const operators = ["+", "-", "×", "÷", "%"];

            let parts = result.value.split(/[\+\-\×\÷\%]/);
            let currentNumber = parts[parts.length - 1];

            if (currentNumber.includes(".")) return;

            result.value += ".";

        } else if (operators.includes(value)) {

            if (operators.includes(lastChar)) {
                return;
            }
            justCalculated = false;

            result.value += value;
        } else if (value === "=") {

            if (justCalculated && lastOperator && lastNumber) {
                result.value = eval(result.value + lastOperator + lastNumber);
                return;
            }

            let expression = result.value;

            const match = expression.match(/([\+\-\×\÷])(\d+(\.\d+)?)$/);

            if (match) {
                lastOperator = match[1]
                    .replace("×", "*")
                    .replace("÷", "/");
                lastNumber = match[2];
            }

            expression = expression
                .replace(/×/g, "*")
                .replace(/÷/g, "/");

            expression = expression.replace(/(\d+(\.\d+)?)%/g, "($1*0.01)");

            try {
                result.value = eval(expression);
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