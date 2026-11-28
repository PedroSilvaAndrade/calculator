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


const botao1 = document.getElementById("1")
botao1.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 1;
    } else if (num2 === null) {
        num2 = 1;
    }
})

const botao2 = document.getElementById("2")
botao1.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 2;
    } else if (num2 === null) {
        num2 = 2;
    }
})

const botao3 = document.getElementById("3")
botao1.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 3;
    } else if (num2 === null) {
        num2 = 3;
    }
})

const botao4 = document.getElementById("4")
botao1.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 4;
    } else if (num2 === null) {
        num2 = 4;
    }
})

const botao5 = document.getElementById("5")
botao1.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 5;
    } else if (num2 === null) {
        num2 = 5;
    }
})

const botao6 = document.getElementById("6")
botao1.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 6;
    } else if (num2 === null) {
        num2 = 6;
    }
})

const botao7 = document.getElementById("7")
botao1.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 7;
    } else if (num2 === null) {
        num2 = 7;
    }
})

const botao8 = document.getElementById("8")
botao1.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 8;
    } else if (num2 === null) {
        num2 = 8;
    }
})

const botao9 = document.getElementById("9")
botao1.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 9;
    } else if (num2 === null) {
        num2 = 9;
    }
})

const botao0 = document.getElementById("0")
botao1.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 0;
    } else if (num2 === null) {
        num2 = 0;
    }
})




