// const add = (a, b) => a + b;
// const subtract = (a, b) => a - b;
// const multiply = (a, b) => a * b;
// const divide = (a, b) => {
//     if (b === 0) {
//         throw new Error("Can't divide by zero");
//     }
//     return a / b;
// };

// function calculator(operation, a, b) {

//     if (typeof operation !== "function") {
//         throw new Error("Invalid Operation")
//     }

//     return operation(a, b);
// }

// console.log(calculator(add, 20, 10))


// function createBankAccount(initialBalance) {
//     if (typeof initialBalance !== "number" || initialBalance < 0 || !Number.isFinite(initialBalance)) {
//         throw new Error("Invalid inital balance")
//     }

//     let balance = initialBalance;

//     return {
//         deposit(amount) {
//             if (!Number.isFinite(amount) || amount <= 0) {
//                 return "Invalid deposit amount"
//             }

//             balance += amount;
//             return `Deposited ${amount}, Balance: ${balance}`
//         },
//         withdraw(amount) {
//             if (!Number.isFinite(amount) || amount <= 0) {
//                 return "Invalid withdrawal amount"
//             }

//             if(amount>balance){
//                 return "Insufficient Balance"
//              }

//             balance -= amount;
//             return `Withdrawn ${amount}, Balance: ${balance}`
//         },
//         getBalance() {
//             return balance;
//         }
//     }
// }

// const account = createBankAccount(5000)

// console.log(account.deposit(2000))
// console.log(account.withdraw(1000))
// console.log(account.getBalance())

// console.log(account.balance) //Private


// function memorize(fn) {
//     const cache = new Map()

//     return function (...args) {
//         const key = JSON.stringify(args);
//         if (cache.has(key)) {
//             console.log("Returning cached result");

//             return cache.get(key);
//         }

//         console.log("Calculating Results...")
//         const result = fn.apply(this, args);
//         cache.set(key, result)

//         return result;
//     }
// }

// const square = memorize((n) => n * n);

// console.log(square(5));
// console.log(square(10));
// console.log(square(5));

