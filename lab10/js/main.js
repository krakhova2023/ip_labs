/*
 * Lab10: цикли та розгалуження.
 * Виконала: Рахова Каріна, ТК-41.
 *
 * У браузері значення запитуються через prompt. Під node такого вікна немає,
 * тому відповіді беруться по черзі з масиву nodeInput.
 */

const isBrowser = typeof window !== "undefined";

const nodeInput = [
    "5",                 // розмір дошки
    "3", "2", "5",       // прогресія: перший член, знаменник, кількість
    "+", "48", "7",
    "-", "48", "7",
    "*", "48", "7",
    "/", "50", "8",
    "%", "50", "8",
    "/", "9", "0",
    "^", "2", "3",
    "end"
];

function ask(question) {
    return isBrowser ? window.prompt(question) : nodeInput.shift();
}

function report(text) {
    console.log(text);
    if (isBrowser) {
        window.alert(text);
    }
}

const askNumber = (question) => Number(ask(question));

/* ---------- Завдання 1: шахова дошка ---------- */
function drawBoard(size) {
    let row = 0;
    while (row < size) {
        const cells = [];
        for (let column = 0; column < size; column++) {
            // сума індексів парна — світла клітинка, непарна — темна
            cells.push((row + column) % 2 ? "@" : ".");
        }
        console.log(cells.join(" "));
        row++;
    }
}

console.log("Завдання 1. Шахова дошка");
drawBoard(askNumber("Скільки клітинок у стороні дошки?"));
// . @ . @ .
// @ . @ . @
// . @ . @ .
// @ . @ . @
// . @ . @ .

/* ---------- Завдання 2: геометрична прогресія ---------- */
function progressionReport(first, ratio, length) {
    const members = [];
    let current = first;
    let total = 0;

    while (members.length < length) {
        members.push(current);
        total += current;
        current *= ratio;
    }

    return `Прогресія: ${members.join(", ")}. Сума: ${total}`;
}

console.log("Завдання 2. Геометрична прогресія");
const first = askNumber("Перший член прогресії:");
const ratio = askNumber("Знаменник:");
const length = askNumber("Скільки членів додати?");
report(progressionReport(first, ratio, length));
// Прогресія: 3, 6, 12, 24, 48. Сума: 93

/* ---------- Завдання 3: калькулятор ---------- */
function calculate(sign, left, right) {
    switch (sign) {
        case "+": return left + right;
        case "-": return left - right;
        case "*": return left * right;
        case "/": return left / right;
        case "%": return left % right;
        default:  return null;
    }
}

console.log("Завдання 3. Калькулятор");

let sign;
do {
    sign = ask("Дія (+ - * / %) або end для виходу:");

    if (sign === null || sign === "end") {
        break;
    }

    const left = askNumber("Перший операнд:");
    const right = askNumber("Другий операнд:");
    const value = calculate(sign, left, right);

    if (value === null) {
        report(`Дія "${sign}" не підтримується`);
    } else if (Number.isFinite(value)) {
        report(`${left} ${sign} ${right} = ${value}`);
    } else {
        report("Помилка: ділення на нуль або некоректне число");
    }
} while (true);

console.log("Роботу завершено");
// 48 + 7 = 55
// 48 - 7 = 41
// 48 * 7 = 336
// 50 / 8 = 6.25
// 50 % 8 = 2
// Помилка: ділення на нуль або некоректне число
// Дія "^" не підтримується
// Роботу завершено
