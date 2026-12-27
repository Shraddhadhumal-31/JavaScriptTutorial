
const num1Elmt = document.getElementById("num1");
const num2Elmt = document.getElementById("num2");
const resultElmt = document.getElementById("result");
const errorElmt = document.getElementById("error");

const calculator = {
    n1: 0,
    n2: 0,

    addition: function () {
        return this.n1 + this.n2;
    },

    subtraction: function () {
        return this.n1 - this.n2;
    },

    multiplication: function () {
        return this.n1 * this.n2;
    },

    division: function () {
        if (this.n2 === 0) {
            return "Cannot divide by zero";
        }
        return this.n1 / this.n2;
    }
};

// Common function to get input values
function getNumbers() {

    if (num1Elmt.value === "" || num2Elmt.value === "") {
        errorElmt.textContent = "Please enter both numbers!";
        return false;
    }

    calculator.n1 = Number(num1Elmt.value);
    calculator.n2 = Number(num2Elmt.value);

    errorElmt.textContent = "";
    return true;
}

// Addition
document.getElementById("add").addEventListener("click", () => {

    if (!getNumbers()) return;

    resultElmt.textContent = calculator.addition();
});

// Subtraction
document.getElementById("sub").addEventListener("click", () => {

    if (!getNumbers()) return;

    resultElmt.textContent = calculator.subtraction();
});

// Multiplication
document.getElementById("mul").addEventListener("click", () => {

    if (!getNumbers()) return;

    resultElmt.textContent = calculator.multiplication();
});

// Division
document.getElementById("div").addEventListener("click", () => {

    if (!getNumbers()) return;

    resultElmt.textContent = calculator.division();
});

// Clear
document.getElementById("clear").addEventListener("click", () => {

    num1Elmt.value = "";
    num2Elmt.value = "";

    resultElmt.textContent = "0";
    errorElmt.textContent = "";
});
