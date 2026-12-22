/*
 * Lab9: змінні, область видимості, типи даних.
 * Виконала: Рахова Каріна, ТК-41.
 * Під кожним викликом записано, що з'являється в консолі.
 */

// Друкує заголовок завдання
const title = (text) => console.log(`--- ${text} ---`);

// Запускає код із можливою помилкою і друкує її, щоб скрипт не зупинився
function attempt(action) {
    try {
        action();
    } catch ({ name, message }) {
        console.log(`${name}: ${message}`);
    }
}

/* ---------- Завдання 1: hoisting ---------- */
title("Завдання 1");

console.log(a); // undefined
var a = 10;
// Оголошення var піднімається на початок, а присвоєння залишається на своєму місці.

attempt(() => {
    console.log(b); // ReferenceError: Cannot access 'b' before initialization
    let b = 20;
});

attempt(() => {
    console.log(c); // ReferenceError: Cannot access 'c' before initialization
    const c = 30;
});
// let і const теж "відомі" блоку, але до свого рядка лежать у тимчасовій мертвій зоні.

/* ---------- Завдання 2: область видимості ---------- */
title("Завдання 2");

function testScope() {
    if (true) {
        var x = 5;
        let y = 10;
        const z = 15;
    }
    console.log(x); // 5
    attempt(() => console.log(y)); // ReferenceError: y is not defined
    attempt(() => console.log(z)); // ReferenceError: z is not defined
}

testScope();
// Після if доступна лише x: var не зважає на фігурні дужки блоку.

/* ---------- Завдання 3: приведення типів ---------- */
title("Завдання 3");

console.log(5 + "5");       // 55   (це рядок: + з рядком означає склеювання)
console.log("5" - 2);       // 3    (мінус працює лише з числами)
console.log(true + false);  // 1    (true це 1, false це 0)
console.log(null + 1);      // 1    (null стає нулем)
console.log(undefined + 1); // NaN  (undefined не перетворюється на число)
console.log(0 == false);    // true (перед порівнянням false стає 0)
console.log(0 === false);   // false (number і boolean — різні типи)

/* ---------- Завдання 4: const і Object.freeze ---------- */
title("Завдання 4");

const person = {
    name: "John",
    age: 30
};

person.age = 31;
person.city = "New York";
console.log(person); // { name: 'John', age: 31, city: 'New York' }

attempt(() => {
    person = { name: "Alice", age: 25 }; // TypeError: Assignment to constant variable.
});

Object.freeze(person);
person.age = 99;      // без змін: об'єкт заморожений
person.hobby = "dance"; // нова властивість не додається
console.log(person); // { name: 'John', age: 31, city: 'New York' }
console.log(`Заморожений: ${Object.isFrozen(person)}`); // Заморожений: true

/* ---------- Завдання 5: визначення типу ---------- */
title("Завдання 5");

function checkType(value) {
    const type = typeof value;
    return type;
}

console.log(checkType(10));      // number
console.log(checkType("Hello")); // string
console.log(checkType(null));    // object

// Додаткова перевірка на кількох значеннях одразу
const samples = [true, undefined, 123n, Symbol("id"), [1, 2], Math.round];
console.log(samples.map(checkType).join(", ")); // boolean, undefined, bigint, symbol, object, function
