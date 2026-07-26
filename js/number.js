"use strict";

const positiveInteger = 25;

const negativeInteger = -15;

const floatingPointNumber = 12.5;

const veryLargeNumber = 5e9;

const verySmallNumber = 5e-9;

const largeNumber = 1_000_000;

console.log("Ціле додатне:", positiveInteger);
console.log("Ціле від’ємне:", negativeInteger);
console.log("Число з плаваючою крапкою:", floatingPointNumber);
console.log("Дуже велике число:", veryLargeNumber);
console.log("Дуже мале число:", verySmallNumber);
console.log("Велике число з роздільником:", largeNumber);


// Infinity — нескінченне значення
let numberInfinity = 10 / 0;


// NaN — не число
let notANumber = 'Hello' * 10;

console.log(numberInfinity); 
console.log(notANumber);       

let result = 0.1 + 0.2;

console.log(result); // Результат: 0.30000000000000004, а не 0.3, через обмеження 
//   точності представлення чисел з плаваючою крапкою у JavaScript.


/*
Найбільше ціле число, з яким JavaScript може безпечно працювати,
до цього значення JavaScript може точно представляти кожне ціле число. 
Для більших цілих чисел потрібно використовувати BigInt
*/
let maxSafeInteger = Number.MAX_SAFE_INTEGER;

console.log(maxSafeInteger);     // 9007199254740991
console.log(maxSafeInteger + 1); // 9007199254740992
console.log(maxSafeInteger + 2); // 9007199254740992
console.log(maxSafeInteger + 3); // 9007199254740994
console.log(maxSafeInteger + 4); // 9007199254740996
console.log(maxSafeInteger + 5); // 9007199254740996

// Помітили, що після перевищення Number.MAX_SAFE_INTEGER
// JavaScript перестає точно розрізняти сусідні цілі числа.
// Наприклад, результати додавання 1 і 2 однакові,
// а результати додавання 4 і 5 також однакові.
// Це відбувається через обмежену точність типу Number.


console.log(notANumber + 10); // NaN
console.log(notANumber - 10); // NaN
console.log(notANumber * 10); // NaN
console.log(notANumber / 10); // NaN

// У результаті всіх математичних операцій із NaN отримуємо NaN.
// NaN ніби «заражає» весь математичний вираз:
// якщо в операції бере участь NaN, результатом також буде NaN.

