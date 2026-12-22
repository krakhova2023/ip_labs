/*
 * ПР4, варіант 1: "Система управління курсами".
 * Приклад: онлайн-школа звукорежисури та подкастингу.
 * Виконала: Рахова Каріна, ТК-41.
 */

/* ---------- Базовий конструктор людини ---------- */
function Person(fullName) {
    this.fullName = fullName;
    this.courses = [];
}

// Спільні методи для викладачів і студентів
Person.prototype.enlist = function (course) {
    if (this.courses.includes(course)) {
        return false;
    }
    this.courses.push(course);
    return true;
};

Person.prototype.courseList = function () {
    return this.courses.map((course) => `«${course.title}»`).join(", ") || "курсів поки немає";
};

/* ---------- Teacher ---------- */
function Teacher(fullName, speciality) {
    Person.call(this, fullName);
    this.speciality = speciality;
}
Teacher.prototype = Object.create(Person.prototype);
Teacher.prototype.constructor = Teacher;

Teacher.prototype.addCourse = function (...courses) {
    courses.forEach((course) => {
        if (this.enlist(course)) {
            course.teacher = this;
        }
    });
};

/* ---------- Student ---------- */
function Student(fullName) {
    Person.call(this, fullName);
}
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

Student.prototype.viewCourses = function () {
    console.log(`${this.fullName} навчається на: ${this.courseList()}`);
};

/* ---------- Course ---------- */
function Course(title, lessons) {
    this.title = title;
    this.lessons = lessons;
    this.students = [];
    this.teacher = null;
}

Course.prototype.addStudent = function (student) {
    if (!student.enlist(this)) {
        console.log(`${student.fullName} вже є на курсі «${this.title}»`);
        return;
    }
    this.students.push(student);
};

Course.prototype.info = function () {
    const teacher = this.teacher ? this.teacher.fullName : "не призначено";
    const names = this.students.map((s) => s.fullName).join(", ") || "ще нікого";
    console.log(`«${this.title}», занять: ${this.lessons}. Викладач: ${teacher}. Студенти: ${names}`);
};

/* ---------- Тестові дані ---------- */
const mixing = new Course("Зведення треків", 16);
const microphones = new Course("Мікрофони та запис голосу", 10);
const editing = new Course("Монтаж подкастів", 12);
const foley = new Course("Шумове оформлення відео", 8);

const marta = new Teacher("Марта Ковалик", "звукорежисерка");
const nazar = new Teacher("Назарій Білоус", "продюсер подкастів");
marta.addCourse(mixing, microphones);
nazar.addCourse(editing);

const ulyana = new Student("Уляна Гринів");
const taras = new Student("Тарас Мельничук");
const zlata = new Student("Злата Руденко");

mixing.addStudent(ulyana);
mixing.addStudent(taras);
microphones.addStudent(zlata);
editing.addStudent(ulyana);
editing.addStudent(zlata);

/* ---------- Демонстрація ---------- */
console.log("== Курси ==");
[mixing, microphones, editing, foley].forEach((course) => course.info());
// «Зведення треків», занять: 16. Викладач: Марта Ковалик. Студенти: Уляна Гринів, Тарас Мельничук
// «Мікрофони та запис голосу», занять: 10. Викладач: Марта Ковалик. Студенти: Злата Руденко
// «Монтаж подкастів», занять: 12. Викладач: Назарій Білоус. Студенти: Уляна Гринів, Злата Руденко
// «Шумове оформлення відео», занять: 8. Викладач: не призначено. Студенти: ще нікого

console.log("== Викладачі ==");
for (const teacher of [marta, nazar]) {
    console.log(`${teacher.fullName} (${teacher.speciality}): ${teacher.courseList()}`);
}
// Марта Ковалик (звукорежисерка): «Зведення треків», «Мікрофони та запис голосу»
// Назарій Білоус (продюсер подкастів): «Монтаж подкастів»

console.log("== Студенти ==");
ulyana.viewCourses(); // Уляна Гринів навчається на: «Зведення треків», «Монтаж подкастів»
taras.viewCourses();  // Тарас Мельничук навчається на: «Зведення треків»
zlata.viewCourses();  // Злата Руденко навчається на: «Мікрофони та запис голосу», «Монтаж подкастів»

console.log("== Повторний запис ==");
mixing.addStudent(taras); // Тарас Мельничук вже є на курсі «Зведення треків»

console.log("== Прототипи ==");
console.log(Object.getPrototypeOf(Teacher.prototype) === Person.prototype); // true
console.log(ulyana instanceof Person);            // true
console.log(ulyana instanceof Teacher);           // false
console.log(Object.hasOwn(ulyana, "enlist"));     // false
console.log(ulyana.enlist === marta.enlist);      // true
