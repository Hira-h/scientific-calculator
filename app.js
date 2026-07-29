// =====================================
// ELEMENTS
// =====================================

const display = document.getElementById("display");
const history = document.getElementById("history");
const themeBtn = document.getElementById("themeBtn");

// =====================================
// VARIABLES
// =====================================

let memory = 0;
let isDegree = true;

// =====================================
// DISPLAY FUNCTIONS
// =====================================

function append(value) {
    display.value += value;
}

function scientific(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
    history.textContent = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// =====================================
// BASIC CALCULATION
// =====================================

function calculate() {

    if (display.value.trim() === "") return;

    try {

        let expression = display.value;

        expression = expression.replace(/×/g, "*");
        expression = expression.replace(/÷/g, "/");

        history.textContent = display.value;

        let result = eval(expression);

        display.value = result;

    } catch {

        display.value = "Error";

    }

}

// =====================================
// DARK MODE
// =====================================

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeBtn.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    } else {

        themeBtn.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

    }

});

// =====================================
// KEYBOARD SUPPORT
// =====================================

document.addEventListener("keydown", (e) => {

    const key = e.key;

    if ("0123456789+-*/().".includes(key)) {

        append(key);

    }

    else if (key === "Enter") {

        e.preventDefault();

        calculate();

    }

    else if (key === "Backspace") {

        deleteLast();

    }

    else if (key === "Delete") {

        clearDisplay();

    }

});

// =====================================
// PREVENT TEXT SELECTION
// =====================================

document.onselectstart = () => false;

// =====================================
// EMPTY FUNCTIONS
// (These will be completed in Part 3B)
// =====================================

function square() {}
function cube() {}
function power() {}
function factorial() {}
function percentage() {}
function inverse() {}
function tenPower() {}
function expPower() {}
function randomNumber() {}

function memoryAdd() {}
function memorySubtract() {}
function memoryRecall() {}
function memoryClear() {}

function toBinary() {}
function toOctal() {}
function toHex() {}

function toggleMode(btn) {}
// =====================================
// SCIENTIFIC FUNCTIONS
// =====================================

// x²
function square() {

    let num = Number(display.value);

    if (isNaN(num)) return;

    history.textContent = `${num}²`;

    display.value = Math.pow(num, 2);

}

// x³
function cube() {

    let num = Number(display.value);

    if (isNaN(num)) return;

    history.textContent = `${num}³`;

    display.value = Math.pow(num, 3);

}

// xʸ
function power() {

    append("**");

}

// x!
function factorial() {

    let num = Number(display.value);

    if (!Number.isInteger(num) || num < 0) {

        display.value = "Error";

        return;

    }

    let result = 1;

    for (let i = 2; i <= num; i++) {

        result *= i;

    }

    history.textContent = `${num}!`;

    display.value = result;

}

// %
function percentage() {

    let num = Number(display.value);

    if (isNaN(num)) return;

    history.textContent = `${num}%`;

    display.value = num / 100;

}

// 1/x
function inverse() {

    let num = Number(display.value);

    if (num === 0) {

        display.value = "Error";

        return;

    }

    history.textContent = `1/${num}`;

    display.value = 1 / num;

}

// 10ˣ
function tenPower() {

    let num = Number(display.value);

    if (isNaN(num)) return;

    history.textContent = `10^${num}`;

    display.value = Math.pow(10, num);

}

// eˣ
function expPower() {

    let num = Number(display.value);

    if (isNaN(num)) return;

    history.textContent = `e^${num}`;

    display.value = Math.exp(num);

}

// Random
function randomNumber() {

    display.value = Math.random().toFixed(10);

}

// =====================================
// UPDATE calculate()
// Replace ONLY the calculate() function
// from Part 3A with this one
// =====================================

function calculate() {

    if (display.value.trim() === "") return;

    try {

        let expression = display.value;

        expression = expression.replace(/×/g, "*");
        expression = expression.replace(/÷/g, "/");

        expression = expression.replace(/π/g, Math.PI);
        expression = expression.replace(/Math.PI/g, Math.PI);

        expression = expression.replace(/Math.E/g, Math.E);
        expression = expression.replace(/\be\b/g, Math.E);

        expression = expression.replace(/sqrt\(/g, "Math.sqrt(");
        expression = expression.replace(/log\(/g, "Math.log10(");
        expression = expression.replace(/ln\(/g, "Math.log(");

        expression = expression.replace(/sin\(/g, "Math.sin(");
        expression = expression.replace(/cos\(/g, "Math.cos(");
        expression = expression.replace(/tan\(/g, "Math.tan(");

        history.textContent = display.value;

        display.value = eval(expression);

    }

    catch {

        display.value = "Error";

    }

}
// =====================================
// MEMORY FUNCTIONS
// =====================================

function memoryAdd() {

    let value = parseFloat(display.value);

    if (!isNaN(value)) {

        memory += value;

    }

}

function memorySubtract() {

    let value = parseFloat(display.value);

    if (!isNaN(value)) {

        memory -= value;

    }

}

function memoryRecall() {

    display.value += memory;

}

function memoryClear() {

    memory = 0;

}

// =====================================
// DEGREE / RADIAN MODE
// =====================================

function toggleMode(btn) {

    isDegree = !isDegree;

    btn.textContent = isDegree ? "DEG" : "RAD";

}

// =====================================
// ANGLE CONVERSION
// =====================================

function toRadians(angle) {

    return angle * Math.PI / 180;

}

function sin(value) {

    value = Number(value);

    return isDegree ? Math.sin(toRadians(value))
                    : Math.sin(value);

}

function cos(value) {

    value = Number(value);

    return isDegree ? Math.cos(toRadians(value))
                    : Math.cos(value);

}

function tan(value) {

    value = Number(value);

    return isDegree ? Math.tan(toRadians(value))
                    : Math.tan(value);

}

// =====================================
// BINARY
// =====================================

function toBinary() {

    let num = parseInt(display.value);

    if (isNaN(num)) {

        display.value = "Error";

        return;

    }

    history.textContent = display.value;

    display.value = num.toString(2);

}

// =====================================
// OCTAL
// =====================================

function toOctal() {

    let num = parseInt(display.value);

    if (isNaN(num)) {

        display.value = "Error";

        return;

    }

    history.textContent = display.value;

    display.value = num.toString(8);

}

// =====================================
// HEXADECIMAL
// =====================================

function toHex() {

    let num = parseInt(display.value);

    if (isNaN(num)) {

        display.value = "Error";

        return;

    }

    history.textContent = display.value;

    display.value = num.toString(16).toUpperCase();

}

// =====================================
// REPLACE calculate()
// =====================================

function calculate() {

    if (display.value.trim() === "") return;

    try {

        let expression = display.value;

        expression = expression.replace(/×/g, "*");
        expression = expression.replace(/÷/g, "/");

        expression = expression.replace(/π/g, Math.PI);
        expression = expression.replace(/Math\.PI/g, Math.PI);

        expression = expression.replace(/Math\.E/g, Math.E);
        expression = expression.replace(/\be\b/g, Math.E);

        expression = expression.replace(/sqrt\(/g, "Math.sqrt(");
        expression = expression.replace(/log\(/g, "Math.log10(");
        expression = expression.replace(/ln\(/g, "Math.log(");

        // Degree / Radian aware functions
        expression = expression.replace(/sin\((.*?)\)/g,
            (_, x) => `sin(${x})`);

        expression = expression.replace(/cos\((.*?)\)/g,
            (_, x) => `cos(${x})`);

        expression = expression.replace(/tan\((.*?)\)/g,
            (_, x) => `tan(${x})`);

        history.textContent = display.value;

        let answer = eval(expression);

        display.value = answer;

    }

    catch {

        display.value = "Error";

    }

}

// =====================================
// EXTRA KEYBOARD SHORTCUTS
// =====================================

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

        clearDisplay();

    }

    if (e.key === "r") {

        randomNumber();

    }

});

// =====================================
// BUTTON ANIMATION
// =====================================

document.querySelectorAll("button").forEach(button => {

    button.addEventListener("click", () => {

        button.style.transform = "scale(.95)";

        setTimeout(() => {

            button.style.transform = "";

        }, 120);

    });

});