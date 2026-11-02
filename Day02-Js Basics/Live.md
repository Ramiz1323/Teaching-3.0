# Live Coding Practice

> **Topic:** JavaScript operators, hoisting, and conditional logic

Work through each exercise in the browser console or a JavaScript file. Before
running code, predict the output wherever prompted.

---

## 1. Basic Operators

Practice arithmetic, assignment, increment/decrement, comparison, logical, and
bitwise operators.

### A. Arithmetic Operators

Create two numbers, `a = 10` and `b = 3`. Perform and log:

```js
const a = 10;
const b = 3;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);
```

### B. Assignment Operators

Start with `x = 5` and add `3` using the regular assignment operator:

```js
let x = 5;
x = x + 3;
```

Rewrite the same operation using `+=`. Repeat the exercise with `-=`, `*=`,
and `/=`.

### C. Increment and Decrement

Use `count++` and log the value before and after the operation. Repeat the
exercise with `count--`.

```js
let count = 5;
console.log("Before:", count);
count++;
console.log("After:", count);
```

### D. Equality Comparison

Compare the following values and observe the difference:

```js
console.log(5 == "5");
console.log(5 === "5");
```

### E. Relational Operators

Check whether `10` is:

- Greater than `5`
- Less than `20`
- Equal to `10`

### F. Logical Operators

Evaluate each expression:

```js
true && false;
true || false;
!true;
```

### G. Predict the Output

Predict the result before running the expressions:

```js
(5 > 3 && 10 > 8);
(5 > 3 || 10 < 8);
```

### H. Bitwise Operators

Evaluate `5 & 1` and `5 | 1`. Write the results and a brief observation. A
detailed explanation is not required yet.

---

## 2. Variable Hoisting in JavaScript

For each example, predict the output before running the code.

### A. Hoisting with `var`

```js
console.log(a);
var a = 10;
```

### B. Hoisting with `let`

```js
console.log(b);
let b = 10;
```

### C. Function Declaration

```js
test();

function test() {
  console.log("Hello");
}
```

### D. Function Expression

Call the function before it is initialized. Write what happens and explain why.

```js
hello();

var hello = function () {
  console.log("Hi");
};
```

### E. Reflection

Write one sentence answering each question:

- What gets hoisted?
- What does not get hoisted fully?

---

## 3. Conditional Operators

Practice `if`, `else`, `else if`, the ternary operator, and `switch`.

### A. Check Age

Use `prompt` to take an age as input:

- If `age > 18`, log `"Adult"`.
- Otherwise, log `"Minor"`.

### B. Grade Calculator

Write a program with these rules:

| Marks | Result |
| --- | --- |
| `marks >= 90` | `"A grade"` |
| `marks >= 75` | `"B grade"` |
| `marks >= 50` | `"C grade"` |
| Otherwise | `"Fail"` |

### C. Identify the City

Create `city = "Bhopal"` and apply these rules:

- If the city is `"Bhopal"`, log `"MP"`.
- Else if the city is `"Delhi"`, log `"Capital"`.
- Otherwise, log `"Unknown City"`.

### D. Use a Ternary Operator

Set `score = 40`. Use a ternary operator to return `"Pass"` when the score is
greater than `35`; otherwise, return `"Fail"`.

### E. Convert `if...else` to a Ternary

Convert this logic into a ternary expression:

```js
if (temperature > 30) {
  "Hot";
} else {
  "Pleasant";
}
```

### F. Use a `switch` Statement

Take a day number from `1` to `7` and print the corresponding day name. Use
`"Invalid Day"` as the default case.

### G. Combine Conditions

If `age > 18` **and** `country == "India"`, log `"Eligible for Vote"`.
Otherwise, log `"Not Eligible"`.
