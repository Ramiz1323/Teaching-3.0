"use strict"

// // Pure Function
// function add(a, b) {
//   return a + b;
// }

// console.log(add(10, 20));

// // Impure Function
// let bonus = 100;

// function calculateSalary(salary) {
//   return salary + bonus;
// }

// console.log(calculateSalary(1000)); // 1100
// bonus = 200;
// console.log(calculateSalary(1000)); // 1200

// // Closures
// function outer(){
//     let message = "Hello tmkc";

//     function inner(){
//         console.log(message);
//     }

//     return inner;
// }

// let result = outer();

// result();

// setTimeout() - Executes code after a specified delay.
// setInterval() - Executes code repeatedly after a specified interval.

// setTimeout(() => {
//     console.log("Hello World");
// }, 1000);

// function greet(){
//     console.log("Hello World");
// }

// setInterval(greet, 1000);

// function runTwice(fn) {
//   if (typeof fn !== "function") {
//     throw new Error("Argument must be a function");
//   }

//   fn();
//   fn();
// }

// function greet() {
//   console.log("Hello JS!");
// }

// runTwice(greet);

// function displayUser({ name, age }) {
//   console.log(`Name: ${name}`);
//   console.log(`Age: ${age}`);
// }

// const user = {
//   name: "John",
//   age: 30,
//   salary: 1000,
// };

// displayUser(user);

// const user = {
//   name: "John",

//   sayHello () {
//     console.log(`Hello, ${this.name}!`);
//   },

//   showName() {
//       setTimeout(() => {
//           console.log(`Hello, ${this.name}!`);
//       },1000)
//   }
// }

// user.sayHello();
// user.showName();

// const numbers = [1, 2, 3, 4, 5];

// const squaredNumbers = numbers.map((number) => {
//     return number * number;
// });

// console.log(numbers);
// console.log(squaredNumbers);

// const numbers =  [10, 15, 20, 25, 30];

// const evenNumbers = numbers.filter((number) => {
//     return number % 2 === 0;
// })

// console.log(numbers);
// console.log(evenNumbers);

// const names = ["Ramiz", "Priya", "Madhumita", "Sunny", "Mia", "Dakota"];

// const hasLongName = names.some(name => name.length > 3);
// const allNamesAreLong = names.every(name => name.length > 3);

// console.log(hasLongName);
// console.log(allNamesAreLong);


// const user = {
//   name: "John",
//   age: 30,
// };

// Object.seal(user);

// try {
//   user.name = "Rand";
// } catch (error) {
//   console.log(error.message);
// }

// try{
//     user.age = 25;
// }catch(err){
//     console.log(err.message)
// }

// try{
//     user.gender = "male";
// }catch(err){
//     console.log(err.message)
// }

// console.log(user);

// const user = {
//     name: "Ramiz",
//     age: 30,

//     address: {
//         city: "Delhi",
//         country: "India",
//     }
// }

// user.address.city = "Mumbai";

// console.log(user.address.city);