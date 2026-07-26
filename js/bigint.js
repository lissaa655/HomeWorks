'use strict';

// Перший спосіб — суфікс n
let firstBigInt = 12345678901234567890n;

// Другий спосіб — функція BigInt()
let secondBigInt = BigInt("12345678901234567890");

console.log(firstBigInt);         // 12345678901234567890n
console.log(typeof firstBigInt);  // bigint

console.log(secondBigInt);        // 12345678901234567890n
console.log(typeof secondBigInt); // bigint


// Перетворюємо максимальне безпечне ціле число на BigInt
let maxSafeBigInt = BigInt(Number.MAX_SAFE_INTEGER);

console.log(maxSafeBigInt);      // 9007199254740991n
console.log(maxSafeBigInt + 1n); // 9007199254740992n
console.log(maxSafeBigInt + 2n); // 9007199254740993n
console.log(maxSafeBigInt + 3n); // 9007199254740994n
console.log(maxSafeBigInt + 4n); // 9007199254740995n
console.log(maxSafeBigInt + 5n); // 9007199254740996n

/* У завданні 2.4 із типом Number деякі сусідні числа
після Number.MAX_SAFE_INTEGER мали однакові значення,
тому що Number втрачав точність.

BigInt точно зберігає великі цілі числа.
Усі результати відрізняються один від одного на 1,
тому втрати точності немає.
*/


const a = 10n;
const b = 10;

console.log(a === b);  // false - строгий оператор порівняння, типи враховуються
console.log(a == b);   // true - нестроге порівняння, типи не враховуються
console.log(typeof a); // bigint 
console.log(typeof b); // number

// 3.4. Змішування типів BigInt і Number

const bigIntNumber = 10n;
const regularNumber = 5;

// console.log(bigIntNumber + regularNumber);

/*Результат: TypeError: Cannot mix BigInt and other types.
Помилка виникає, тому що BigInt і Number не можна змішувати
в арифметичній операції без явного перетворення типів.

console.log(bigIntNumber + BigInt(regularNumber));
*/