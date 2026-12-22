/*
 * Lab11, варіант 1: функції та функціональні вирази.
 * Виконала: Рахова Каріна, ТК-41.
 */

/* 1. Function declaration: сума чисел від 1 до n */
function calculateSum(n) {
    let sum = 0;
    for (let step = 1; step <= n; step++) {
        sum += step;
    }
    return sum;
}

/* 2. Function expression: добуток двох чисел */
const multiply = function (a, b) {
    return a * b;
};

/* 3. Стрілкова функція: степінь */
const power = (a, b) => a ** b;

/* 4. Рекурсія: 1 + 1/2 + ... + 1/n */
function harmonicSeries(n) {
    return n <= 0 ? 0 : 1 / n + harmonicSeries(n - 1);
}

/* 5. Замикання: повернена функція пам'ятає свій множник */
function createMultiplier(multiplier) {
    return function (number) {
        return multiply(number, multiplier);
    };
}

/* 6*. Колбек для кожного елемента множини */
function processSet(set, callback) {
    const results = [];
    set.forEach((item) => results.push(callback(item)));
    return results;
}

/* ---------- Демонстрація ---------- */
console.log("calculateSum");
console.log(calculateSum(10));  // 55
console.log(calculateSum(100)); // 5050
console.log(calculateSum(0));   // 0

console.log("multiply");
console.log(multiply(14, 6));   // 84
console.log(multiply(2.5, -4)); // -10

console.log("power");
console.log(power(5, 3));  // 125
console.log(power(9, 0.5)); // 3
console.log(power(4, 0));  // 1

console.log("harmonicSeries");
console.log(harmonicSeries(1));            // 1
console.log(harmonicSeries(4).toFixed(4)); // 2.0833
console.log(harmonicSeries(10).toFixed(4)); // 2.9290

console.log("createMultiplier");
const double = createMultiplier(2);
const minutesToSeconds = createMultiplier(60);
console.log(double(21));          // 42
console.log(minutesToSeconds(8)); // 480

console.log("processSet");
const rehearsalMinutes = new Set([45, 60, 90, 45]); // повтор у Set не зберігається
console.log(processSet(rehearsalMinutes, minutesToSeconds).join(", ")); // 2700, 3600, 5400
console.log(processSet(rehearsalMinutes, (m) => `${m / 60} год`).join("; ")); // 0.75 год; 1 год; 1.5 год
console.log(processSet(new Set([3, 4, 5]), (x) => power(x, 2)).join(" ")); // 9 16 25
