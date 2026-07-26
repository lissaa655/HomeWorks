'use strict';

// Ціна товару в копійках
const price = 19999;

// Визначаємо кількість повних гривень
const hryvnias = Math.floor(price / 100);

// Визначаємо залишок у копійках
const kopecks = price % 100;

// Виводимо результат за допомогою шаблонного літерала
console.log(`Ціна товару: ${hryvnias} грн ${kopecks} коп.`);

const price2 = 50;
const hryvnias2 = Math.floor(price2 / 100);
const kopecks2 = price2 % 100;
console.log(`Ціна товару: ${hryvnias2} грн ${kopecks2} коп.`);

const price3 = 100000;
const hryvnias3 = Math.floor(price3 / 100);
const kopecks3 = price3 % 100;
console.log(`Ціна товару: ${hryvnias3} грн ${kopecks3} коп.`);

const price4 = 7;
const hryvnias4 = Math.floor(price4 / 100);
const kopecks4 = price4 % 100;
console.log(`Ціна товару: ${hryvnias4} грн ${kopecks4} коп.`);

