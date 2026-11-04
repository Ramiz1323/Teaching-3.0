# JavaScript Level 3: Functions, Arrays and Advanced Logic

30 practical coding questions covering functions, arrays, objects, closures, higher-order functions and asynchronous JavaScript.

Instructions for students:

- Write and execute every solution independently.
- Use meaningful variable and function names.
- Avoid unnecessary global variables.
- Handle invalid inputs and edge cases wherever applicable.
- Do not use external libraries.
- Prefer `const` and `let` over `var`.
- Use modern ES6+ JavaScript.
- Do not use built-in shortcuts when the question specifically asks you to implement the logic yourself.

## Section A: Advanced Functions & Closures

Q1. Custom Calculator Using Higher-Order Functions

Create a function `calculator(operation)` that accepts another function as an argument.

Requirements:

- Create separate functions for addition, subtraction, multiplication and division.
- Pass the selected operation to `calculator()`.
- Return the calculated result.
- Handle division by zero.
- Handle invalid operations.

Example:

```
const add = (a, b) => a + b;

calculator(add, 20, 10);

// Expected output: 30
```

Q2. Create a Private Bank Account Using Closures

Create a function `createBankAccount(initialBalance)`.

It should return an object containing:

- `deposit(amount)`
- `withdraw(amount)`
- `getBalance()`

Requirements:

- Balance must remain private.
- Users must not directly modify the balance.
- Prevent withdrawals greater than the available balance.
- Reject zero or negative transactions.
- Return appropriate transaction messages.

Q3. Function Memoization

Create a function `memoize(fn)` that remembers previously calculated results.

Requirements:

- Accept any function as an argument.
- Store previously calculated results.
- Return cached results when the same input is provided again.
- Avoid recalculating previously processed inputs.

Test using a function that calculates the square of a number.

Example:

```
const square = memoize((n) => n * n);

square(5);
square(5);
square(10);
```

Expected behaviour:

- First `square(5)` calculates the result.
- Second `square(5)` uses the cached result.
- `square(10)` calculates a new result.

Q4. Create a Function That Executes Only Once

Implement a function `once(fn)`.

Requirements:

- The original function must execute only once.
- Subsequent calls must return the first execution's result.
- Preserve the original function's arguments and `this` context.

Example:

```
const initialize = once(() => {
    console.log("Application Initialized");
    return "SUCCESS";
});

initialize();
initialize();
initialize();
```

Expected output:

```
Application Initialized
```

All three calls should return `"SUCCESS"`.

Q5. Create a Custom Rate Limiter

Implement a function `rateLimit(fn, limit)`.

Requirements:

- Allow the function to execute only a limited number of times.
- Once the limit is reached, further calls should be rejected.
- Maintain the call count using a closure.
- Return an appropriate message when the limit is exceeded.

Example:

```
const limitedTask = rateLimit(() => {
    console.log("Task executed");
}, 3);

limitedTask();
limitedTask();
limitedTask();
limitedTask();
```

Expected behaviour: Only three executions are allowed.

Q6. Create a Debounce Function

Implement a reusable `debounce(fn, delay)` function.

Requirements:

- Execute the function only after the user stops triggering it for the specified delay.
- Reset the timer whenever a new call occurs.
- Preserve arguments and `this` context.
- Return a debounced function.

Example:

```
const search = debounce((query) => {
    console.log("Searching:", query);
}, 500);

search("J");
search("Ja");
search("Java");
search("JavaScript");
```

Expected behaviour: Only the final search query should execute if the calls occur within the debounce interval.

## Section B: Advanced Array Manipulation

Q7. Remove Duplicate Objects From an Array

Given:

```
const users = [
    { id: 1, name: "Amit" },
    { id: 2, name: "Rahul" },
    { id: 1, name: "Amit" },
    { id: 3, name: "Priya" },
    { id: 2, name: "Rahul" }
];
```

Create a function that removes duplicate users based on their `id`.

Expected output:

```
[
    { id: 1, name: "Amit" },
    { id: 2, name: "Rahul" },
    { id: 3, name: "Priya" }
]
```

Requirements:

- Preserve the original order.
- Do not modify the original array.
- Use an efficient approach.

Q8. Group Objects Based on a Property

Given:

```
const employees = [
    { name: "Amit", department: "IT" },
    { name: "Rahul", department: "HR" },
    { name: "Priya", department: "IT" },
    { name: "Neha", department: "Finance" },
    { name: "Rohan", department: "HR" }
];
```

Create a function `groupBy(array, key)` that groups objects according to the specified property.

Expected output:

```
{
    IT: [
        { name: "Amit", department: "IT" },
        { name: "Priya", department: "IT" }
    ],
    HR: [
        { name: "Rahul", department: "HR" },
        { name: "Rohan", department: "HR" }
    ],
    Finance: [
        { name: "Neha", department: "Finance" }
    ]
}
```

Q9. Find the Second Largest Unique Number

Given:

```
const numbers = [10, 20, 40, 30, 40, 50, 50];
```

Write a function that returns the second-largest unique number.

Expected output:

```
40
```

Requirements:

- Do not sort the original array.
- Handle duplicate numbers.
- Handle arrays containing fewer than two unique numbers.
- Handle negative numbers.

Q10. Flatten a Nested Array

Given:

```
const numbers = [
    1,
    [2, 3],
    [4, [5, 6]],
    [7, [8, [9]]]
];
```

Create a function `flattenArray()` that converts the nested array into a single-level array.

Expected output:

```
[1, 2, 3, 4, 5, 6, 7, 8, 9]
```

Requirements:

- Implement the solution recursively.
- Do not use `flat(Infinity)`.

Q11. Find the Frequency of Every Element

Given:

```
const words = [
    "apple",
    "banana",
    "apple",
    "orange",
    "banana",
    "apple"
];
```

Create a function that counts the frequency of each element.

Expected output:

```
{
    apple: 3,
    banana: 2,
    orange: 1
}
```

Requirements:

- Work with strings and numbers.
- Use a suitable data structure.
- Do not modify the original array.

Q12. Implement Custom Array Methods

Implement your own versions of:

1. `customMap()`
2. `customFilter()`
3. `customReduce()`

Requirements:

- Accept callback functions.
- Pass element, index and original array to callbacks.
- Return results according to the standard method behaviour.
- Handle empty arrays appropriately, especially in `customReduce()`.
- Do not use the original `map()`, `filter()` or `reduce()` internally.

Test your implementations with different arrays.

## Section C: Advanced Objects & Object-Oriented Logic

Q13. Deep Clone an Object

Given:

```
const user = {
    name: "Ramiz",
    address: {
        city: "Kolkata",
        country: "India"
    },
    skills: ["JavaScript", "React"]
};
```

Create a function `deepClone()` that creates an independent copy of the object.

Requirements:

- Nested objects must be copied.
- Nested arrays must be copied.
- Changing the cloned object must not affect the original.
- Handle circular references.

Q14. Deep Comparison of Two Objects

Create a function `deepEqual(obj1, obj2)`.

Requirements:

- Compare primitive values.
- Compare nested objects.
- Compare arrays.
- Compare objects regardless of property insertion order.
- Return `true` if both objects have equivalent structures and values.

Example:

```
const a = {
    name: "Amit",
    address: { city: "Kolkata" }
};

const b = {
    address: { city: "Kolkata" },
    name: "Amit"
};

console.log(deepEqual(a, b));
```

Expected output:

```
true
```

Q15. Implement a Deep Freeze Function

Create a function `deepFreeze(obj)`.

Requirements:

- Freeze the main object.
- Freeze all nested objects.
- Freeze nested arrays.
- Handle circular references.
- Do not modify primitive values.

Test by attempting to modify nested properties.

Q16. Create a Dynamic Property Access Function

Implement:

```
getNestedValue(object, path)
```

Example:

```
const user = {
    profile: {
        personal: {
            name: "Ramiz",
            age: 20
        }
    }
};

console.log(
    getNestedValue(user, "profile.personal.name")
);
```

Expected output:

```
Ramiz
```

Requirements:

- Support deeply nested properties.
- Return `undefined` when a property does not exist.
- Handle invalid paths.
- Do not throw errors for missing intermediate properties.

Q17. Implement an Object Property Validation System

Create a function `validateUser(user)`.

The user object must contain:

```
{
    name: "Ramiz",
    email: "ramiz@example.com",
    age: 20,
    password: "Ramiz@123"
}
```

Requirements:

- Name must not be empty.
- Email must have a valid basic email format.
- Age must be at least 18.
- Password must contain at least 8 characters.
- Return all validation errors together instead of stopping at the first error.

Example expected result for invalid input:

```
{
    valid: false,
    errors: [
        "Name is required",
        "Invalid email address",
        "Age must be at least 18"
    ]
}
```

Q18. Implement a Custom Object Property Tracker

Create a function `createTrackedObject(initialObject)`.

Requirements:

- Use JavaScript `Proxy`.
- Track when an existing property is modified.
- Track when a new property is added.
- Track when a property is deleted.
- Print the property name and its old and new values where applicable.

Example:

```
const user = createTrackedObject({
    name: "Amit",
    age: 20
});

user.name = "Rahul";
user.city = "Kolkata";
delete user.age;
```

Expected behaviour:

```
Property updated: name
Property added: city
Property deleted: age
```

## Section D: Real-World JavaScript Application Logic

Q19. Build a Shopping Cart System

Create a shopping cart using functions and arrays of objects.

Each product should contain:

```
{
    id: 1,
    name: "Laptop",
    price: 50000,
    quantity: 1
}
```

Implement:

- `addProduct(product)`
- `removeProduct(productId)`
- `updateQuantity(productId, quantity)`
- `getCartTotal()`
- `getCartItems()`
- `clearCart()`

Requirements:

- Do not allow negative quantities.
- Prevent duplicate product IDs by updating their quantities.
- Calculate the correct total.
- Keep the cart state private using closures.

Q20. Build a Student Result Management System

Create an array of student objects.

Each student should have:

```
{
    id: 1,
    name: "Amit",
    marks: {
        maths: 85,
        science: 90,
        english: 78
    }
}
```

Implement:

- Calculate total marks.
- Calculate percentage.
- Find the highest-scoring student.
- Find students who passed all subjects.
- Sort students by percentage.
- Generate a result report for every student.

Requirements:

- Pass marks: 40 per subject.
- Do not modify the original student array.
- Handle missing marks safely.

Q21. Build an Inventory Management System

Create an inventory containing products.

Implement:

- Add a product.
- Update stock quantity.
- Remove a product.
- Search products by name.
- Find products with low stock.
- Calculate the total inventory value.

Requirements:

- Product IDs must be unique.
- Stock cannot be negative.
- Price must be a valid positive number.
- Low stock means fewer than 5 units.

Q22. Build a Search and Filter Engine

Given:

```
const products = [
    { name: "Laptop", category: "Electronics", price: 50000 },
    { name: "Phone", category: "Electronics", price: 20000 },
    { name: "Chair", category: "Furniture", price: 5000 },
    { name: "Table", category: "Furniture", price: 10000 },
    { name: "Headphones", category: "Electronics", price: 3000 }
];
```

Create a reusable function:

```
filterProducts(products, options);
```

Requirements:

- Filter by category.
- Filter by minimum price.
- Filter by maximum price.
- Search by product name.
- Support multiple filters simultaneously.
- Return a new array without changing the original.

Q23. Create a Task Management System

Create a task manager with the following features:

```
{
    id: 1,
    title: "Learn JavaScript",
    completed: false,
    priority: "High"
}
```

Implement:

- Add task.
- Update task.
- Delete task.
- Mark task as completed.
- Filter completed tasks.
- Filter pending tasks.
- Sort tasks by priority.

Requirements:

- IDs must be unique.
- Task title cannot be empty.
- Priority must be Low, Medium or High.
- Keep task data private using closures.

Q24. Build a Custom Event Emitter

Create a class `EventEmitter` that supports:

- `on(event, callback)` – Register an event listener.
- `emit(event, data)` – Execute registered listeners.
- `off(event, callback)` – Remove a specific listener.
- `once(event, callback)` – Execute a listener only once.

Example:

```
const emitter = new EventEmitter();

emitter.on("login", (user) => {
    console.log(`${user} logged in`);
});

emitter.emit("login", "Ramiz");
```

Expected output:

```
Ramiz logged in
```

## Section E: Advanced Logic & JavaScript Internals

Q25. Implement a Promise-Based Delay Function

Create:

```
function delay(ms) {
    // Your implementation
}
```

Requirements:

- Return a Promise.
- Resolve after the specified number of milliseconds.
- Reject invalid delay values.

Example:

```
console.log("Start");

await delay(2000);

console.log("End");
```

Expected output:

```
Start
End
```

The second message should appear after approximately two seconds.

Q26. Implement a Retry Mechanism

Create a function:

```
retry(fn, attempts, delayTime)
```

Requirements:

- Execute an asynchronous function.
- Retry when the function rejects.
- Stop after the maximum number of attempts.
- Wait for the specified delay between attempts.
- Return the successful result.
- Throw the final error if all attempts fail.

Example:

```
const result = await retry(
    fetchUserData,
    3,
    1000
);
```

Q27. Implement a Custom Promise.all()

Create your own implementation:

```
customPromiseAll(promises)
```

Requirements:

- Accept an array of promises or values.
- Resolve when all inputs resolve.
- Preserve the original input order.
- Reject immediately when any input rejects.
- Handle an empty array correctly.

Do not use the native `Promise.all()` internally.

Q28. Build an API Response Transformer

Given an API-style response:

```
const response = {
    status: 200,
    data: {
        users: [
            {
                id: 1,
                firstName: "Amit",
                lastName: "Sharma",
                age: 22
            },
            {
                id: 2,
                firstName: "Priya",
                lastName: "Das",
                age: 25
            }
        ]
    }
};
```

Create a function `transformUsers(response)`.

Requirements:

- Validate the response structure.
- Extract user information.
- Generate a `fullName` property.
- Categorize users as:
  - Junior: age below 23.
  - Senior: age 23 or above.
- Return a clean transformed array.
- Handle missing or invalid API data.

Expected structure:

```
[
    {
        id: 1,
        fullName: "Amit Sharma",
        age: 22,
        category: "Junior"
    },
    {
        id: 2,
        fullName: "Priya Das",
        age: 25,
        category: "Senior"
    }
]
```

Q29. Build a Concurrent Task Executor

Create a function:

```
async function executeWithLimit(tasks, limit) {
    // Your implementation
}
```

Requirements:

- Accept an array of asynchronous functions.
- Execute only a specified number concurrently.
- Start another task when an existing task finishes.
- Preserve the original task result order.
- Handle rejected tasks appropriately.

Example:

```
const tasks = [
    () => fetchData(1),
    () => fetchData(2),
    () => fetchData(3),
    () => fetchData(4),
    () => fetchData(5)
];

const results = await executeWithLimit(tasks, 2);
```

At most two tasks should be running simultaneously.

Q30. Build a Mini User Management System

Create a user management system using functions, closures, arrays, objects and higher-order functions.

Each user should contain:

```
{
    id: 1,
    name: "Ramiz",
    email: "ramiz@example.com",
    age: 20,
    role: "student",
    active: true
}
```

Implement the following methods:

| Method                 | Functionality                 |
| ---------------------- | ----------------------------- |
| `addUser(user)`        | Add a new user                |
| `getUser(id)`          | Find user by ID               |
| `updateUser(id, data)` | Update user information       |
| `deleteUser(id)`       | Delete a user                 |
| `getAllUsers()`        | Return all users              |
| `getActiveUsers()`     | Return only active users      |
| `getUsersByRole(role)` | Filter users by role          |
| `searchUsers(query)`   | Search users by name or email |
| `getUserStatistics()`  | Generate user statistics      |

Additional requirements:

1. Store the user array privately using closures.
2. Prevent duplicate IDs and emails.
3. Validate user information.
4. Do not expose the original internal array.
5. Use immutable updates where appropriate.
6. Handle invalid IDs and missing users.
7. Return meaningful success and error responses.
8. Use proper function separation and readable code.
