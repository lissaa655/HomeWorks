'use strict';

const singleQuotes = 'Hello!';

const doubleQuotes = "Hello!";

const backticks = `Hello!`;

console.log(singleQuotes); 

console.log(doubleQuotes); 

console.log(backticks);    


// екранування подвійних лапок
const textWithEscaping = "Він сказав: \"Це — 'звичайна' помилка\".";

//  шаблонний літерал
const textWithBackticks = `Він сказав: "Це — 'звичайна' помилка".`;

console.log(textWithEscaping);
console.log(textWithBackticks);

/*Обидва способи виводять однаковий текст.
Шаблонний літерал зі зворотними лапками зручніший,
оскільки одинарні й подвійні лапки всередині рядка
не потрібно екранувати символом \.
*/


const name = 'Olena';
const age = 46;
const city = 'Grafton';

const message = `Привіт! Мене звати ${name}, мені ${age} років, живу у ${city}. Мій вік у місяцях — ${age * 12}.`;

console.log(message);

console.log(message.length);               // Довжина рядка - 81
console.log(message[0]);                   // Перший символ: П
console.log(message[4]);                   // П’ятий символ: і
console.log(message[message.length - 1]);  // Останній символ: .


const greeting = 'Hello';

greeting[0] = 'J';

console.log(greeting); // Hello

/*Очікували отримати: Jello, отримали: Hello
Перший символ рядка не змінився.
Рядки в JavaScript є immutable — незмінними.
Не можна змінити окремий символ рядка через його індекс.
*/

