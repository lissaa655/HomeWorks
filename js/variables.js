'use strict'

// не змінюється
const firstName = "Olena";
// не змінюється
const lastName = "Melnyk";
// змінюється
let age = 45;

// змінюється
let city = "Grafton";
city = "Boston"; // Результат: у консолі виводиться "Boston".
//змінюється
let currentHobby = "Learning programming";
// не змінюється
const birthYear = 1980;
//  змінюється
let favoriteColor = "blue";
favoriteColor = "green"; // Результат: у консолі виводиться "green".

console.log("Ім’я:", firstName);
console.log("Прізвище:", lastName);
console.log("Вік:", age);
console.log("Місто:", city);
console.log("Поточне хобі:", currentHobby);
console.log("Рік народження:", birthYear);
console.log("Улюблений колір:", favoriteColor);

age = age + 1;
console.log("Вік після дня народження:", age);

const businessCard  ="Привіт! Мене звати " + firstName + " " + lastName + ", мені " + age + " років, живу у " + city + ".";

console.log(businessCard);

//birthYear = 1981;
//console.log("Рік народження:", birthYear);
// Результат: TypeError: Assignment to constant variable.

//const firstName = "Anna";
//console.log("Ім’я:", firstName);
// Результат: SyntaxError: Identifier 'firstName' has already been declared.