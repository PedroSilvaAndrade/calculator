let expression = []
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
botaoAdd.addEventListener("click", () => {
    operation = "+";
})

const botaoSub = document.getElementById("sub")
botaoSub.addEventListener("click", () => {
    operation = "-";
})

const botaoMult = document.getElementById("mul")
botaoMult.addEventListener("click", () => {
    operation = "*";
})

const botaoDivide = document.getElementById("div")
botaoDivide.addEventListener("click", () => {
    operation = "/";
})


const buttonOne = document.getElementById("one")
buttonOne.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 1;
    } else if (num2 === null) {
        num2 = 1;
    }
    expression.push(num1 || num2)
})

const buttonTwo = document.getElementById("two")
buttonTwo.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 2;
    } else if (num2 === null) {
        num2 = 2;
    }
    expression.push(num1 || num2)
})

const buttonThree = document.getElementById("three")
buttonThree.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 3;
    } else if (num2 === null) {
        num2 = 3;
    }
    expression.push(num1 || num2)
})

const buttonFour = document.getElementById("four")
buttonFour.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 4;
    } else if (num2 === null) {
        num2 = 4;
    }
    expression.push(num1 || num2)
})

const buttonFive = document.getElementById("five")
buttonFive.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 5;
    } else if (num2 === null) {
        num2 = 5;
    }
    expression.push(num1 || num2)
})

const buttonSix = document.getElementById("six")
buttonSix.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 6;
    } else if (num2 === null) {
        num2 = 6;
    }
    expression.push(num1 || num2)
})

const buttonSeven = document.getElementById("seven")
buttonSeven.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 7;
    } else if (num2 === null) {
        num2 = 7;
    }
    expression.push(num1 || num2)
})

const buttonEight = document.getElementById("eight")
buttonEight.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 8;
    } else if (num2 === null) {
        num2 = 8;
    }
    expression.push(num1 || num2)
})

const buttonNine = document.getElementById("nine")
buttonNine.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 9;
    } else if (num2 === null) {
        num2 = 9;
    }
    expression.push(num1 || num2)
})

const buttonZero = document.getElementById("zero")
buttonZero.addEventListener("click", () => {
    if (num1 === null) {
        num1 = 0;
    } else if (num2 === null) {
        num2 = 0;
    }
    expression.push(num1 || num2)
})


const content = document.getElementById("screenContent")
document.querySelector(".buttons").addEventListener("click", () => {
    for (const items of expression) {
         content.textContent = expression.join(" ");
    }
});


const buttonClear = document.getElementById("clear")
buttonClear.addEventListener("click", () => {
    content.textContent = "";
    expression = [];
})


console.log(expression)

