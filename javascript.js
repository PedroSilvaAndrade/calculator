let num1 = null;
let num2 = null;
let operation = null;

function add (num1, num2) {
    return num1 + num2;
}

function subtract (num1, num2) {
    return num1 - num2;
}

function multiply (num1, num2) {
    return num1 * num2;
}

function divide (num1, num2) {
    return num1 / num2;
}

function operate (operation, num1, num2) {
    switch (operation) {
        case "+":
            return add(num1, num2);
        case "-":
            return subtract(num1, num2);
        case "*":
            return multiply(num1, num2);
        case "/":
            return divide(num1, num2);
        default:
            return null;
    }
}

const botaoEqual = document.getElementById("equal")
botaoEqual.addEventListener("click", () => {
    operation = "=";
})

const botaoAdd = document.getElementById("add")
botaoEqual.addEventListener("click", () => {
    operation = "+";
})

const botaoSub = document.getElementById("sub")
botaoEqual.addEventListener("click", () => {
    operation = "-";
})

const botaoMult = document.getElementById("mul")
botaoEqual.addEventListener("click", () => {
    operation = "*";
})

const botaoDivide = document.getElementById("div")
botaoEqual.addEventListener("click", () => {
    operation = "/";
})


const buttonOne = document.getElementById("one")
botao1.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 1;
    } else if (num2 === null) {
        num2 = 1;
    }
})

const buttonTwo = document.getElementById("two")
botao1.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 2;
    } else if (num2 === null) {
        num2 = 2;
    }
})

const buttonThree = document.getElementById("three")
botao1.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 3;
    } else if (num2 === null) {
        num2 = 3;
    }
})

const buttonFour = document.getElementById("four")
botao1.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 4;
    } else if (num2 === null) {
        num2 = 4;
    }
})

const buttonFive = document.getElementById("five")
botao1.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 5;
    } else if (num2 === null) {
        num2 = 5;
    }
})

const buttonSix = document.getElementById("six")
botao1.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 6;
    } else if (num2 === null) {
        num2 = 6;
    }
})

const buttonSeven = document.getElementById("seven")
botao1.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 7;
    } else if (num2 === null) {
        num2 = 7;
    }
})

const buttonEigth = document.getElementById("eight")
botao1.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 8;
    } else if (num2 === null) {
        num2 = 8;
    }
})

const buttonNine = document.getElementById("nine")
botao1.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 9;
    } else if (num2 === null) {
        num2 = 9;
    }
})

const buttonZero = document.getElementById("0")
botao1.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 0;
    } else if (num2 === null) {
        num2 = 0;
    }
})

const content = document.getElementById("contentTxt")
content.textContent = "Aaaaaaaaaaaaaaa";