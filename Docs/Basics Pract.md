# JavaScript Basics - Assignment 1

## Introduction to JavaScript

1. Open any website, right-click, select **Inspect**, open the **Console**, and
   type:

   ```js
   document.title
   ```

2. Try:

   ```js
   alert("Hello");
   ```

3. In your own words, complete this sentence: **If HTML is the skeleton and
   CSS is the clothes, what is JavaScript?**
4. Write one example of where you have seen JavaScript being used, such as a
   popup or animation.

**Goal:** Observe what JavaScript does on a webpage.

## Linking JavaScript Files

1. Create an HTML file and link a JavaScript file:

   ```html
   <script src="app.js"></script>
   ```

2. In `app.js`, write:

   ```js
   console.log("Connected!");
   ```

3. Move the `script` tag to the `<head>` section and observe what happens.
4. Try using `defer` with two scripts:

   ```html
   <script defer src="script1.js"></script>
   <script defer src="script2.js"></script>
   ```

**Goal:** Understand how to connect JavaScript with HTML.

## Running JavaScript in the Browser Console

1. Open the browser console and type:

   ```js
   2 + 2
   ```

2. Try:

   ```js
   alert("Hi");
   ```

3. Try:

   ```js
   prompt("Your name?");
   ```

4. Declare a variable and evaluate it:

   ```js
   let city = "Bhopal";
   city;
   ```

# JavaScript Basics - Assignment 2

## Variables and Keywords: `var`, `let`, and `const`

1. Declare your name using all three keywords:

   ```js
   var a = "Ramiz";
   let b = "XMentor";
   const c = "School";
   ```

2. Try reassigning each variable:

   ```js
   a = "Updated";
   b = "Updated";
   c = "Updated";
   ```

3. Create a variable inside curly braces using `let`, then try to log it
   outside the block.
4. Predict the output before running the code.
5. Write three examples of situations where `const` is useful, such as `PI` or
   `baseURL`.

## Logging and Interaction

1. Log a name, age, and city using `console.log`, `console.info`, and
   `console.warn`.
2. Use `prompt` to ask for a user's name, then display a welcome message with
   `alert`.
3. Log the `typeof` value returned by `prompt`.
4. Try the following and observe the result:

   ```js
   let age = prompt("Enter age:");
   console.log(age + 5);
   ```

## Working with Strings

1. Create a string:

   ```js
   let msg = "I love Football";
   ```

2. Try `msg.slice(2, 6)` and predict the result.
3. Try `msg.split(" ")` and count the words.
4. Try `msg.replace("love", "study at")`.
5. Use a template string:

   ```js
   let name = "Ramiz";
   console.log(`Hey ${name}, welcome to JS!`);
   ```

6. Check whether the message includes `"love"`:

   ```js
   msg.includes("love");
   ```

## Statements and Semicolons

1. Remove a semicolon and check whether the code still runs.
2. Combine two statements on one line and see whether the code breaks.
3. Write three `console.log` statements without semicolons and predict the
   output.

## Comments

1. Write your name as a single-line comment.
2. Write a three-line comment explaining what your code does.
3. Comment out one `console.log` statement and check the output.

# JavaScript Basics - Assignment 3

## Expressions vs. Statements

1. Type `5 + 10`. This is an expression.
2. Type `let x = 10;`. This is a statement.
3. Which one produces a value immediately?
4. Try:

   ```js
   let y = (5 + 10) * 2;
   console.log(y);
   ```

5. Write one sentence explaining the difference between an expression and a
   statement.

## Data Types

1. Create variables with different data types:

   ```js
   let age = 25;
   let name = "Ramiz";
   let isStudent = true;
   let skills = ["JS", "HTML"];
   let user = { city: "Kolkata" };
   let x = null;
   let y;
   let z = Symbol("id");
   ```

2. Log the `typeof` value of each variable.
3. Change one value and check its `typeof` value again.
4. Try adding a number and a string together. Observe the result.

## Special Values

1. Log each of the following:

   ```js
   1 / 0;
   0 / 0;
   Number("abc");
   undefined + 1;
   ```

2. Write down what appears, such as `Infinity` or `NaN`.
3. Write one sentence explaining when to use `null` versus `undefined`.

## Primitive vs. Reference Values

1. Run the following code and compare the values of `x` and `y`:

   ```js
   let x = 5;
   let y = x;
   y = 10;
   console.log(x, y);
   ```

2. Run the following code:

   ```js
   let obj1 = { name: "Ramiz" };
   let obj2 = obj1;
   obj2.name = "XMentor";
   console.log(obj1.name);
   ```

3. Observe which values change together.
4. Draw memory boxes on paper to visualize the difference between primitive
   and reference values.
