/**
 * Create a task manager with the following features:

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

 */

function createTaskManager() {
    let tasks = [];

    const validPriorities = ["Low", "Medium", "High"];

    return {
        addTask(task) {
            if (!task ||
                !Number.isInteger(task.id) ||
                typeof task.title !== "string" ||
                task.title.trim() === "" ||
                !validPriorities.includes(task.priority)) {
                return "Invalid task";
            }

            if (tasks.some(item => item.id === task.id)) {
                return "Task ID already exists"
            }

            tasks.push({
                ...task,
                completed: false
            })
        },

        updateTask(id, updatedData) {
            const index = tasks.findIndex(task => task.id === id);

            if (index === -1) {
                return "Task not found"
            }

            if (updatedData.title !== undefined && (typeof updatedData.title !== "string" || updatedData.title.trim() === "")) {
                return "Invalid title"
            }
            //Validation

            tasks[index] = {
                ...tasks[index],
                ...updatedData
            };

            return "Task Updated"
        },

        deleteTask(id) {
            const oldLength = tasks.length;

            tasks = tasks.filter(task => task.id !== id);

            return tasks.length < oldLength ? "Task Deleted" : "Task not found"
        },

        completeTask(id) {
            const task = tasks.find(item => item.id === id)

            if (!task) {
                return "Task Not Found"
            }

            task.completed = true
            return "Task Completed"
        },

        getCompletedTasks() {
            return tasks.filter(task => !task.completed);
        },

        getPendingTasks() {
            const priorityRank = {
                High: 3,
                Medium: 2,
                Low: 1
            }

            return [...tasks].sort((a, b) =>
                priorityRank[b.priority] - priorityRank[a.priority]
            )
        },

        getAllTasks(){
            return tasks.map(task => ({ ...task }));
        }
    };
}

// ==============================
// TASK MANAGER TEST CASES
// ==============================

const manager = createTaskManager();

// 1. ADD TASK
console.log("========== ADD TASK ==========");

console.log(manager.addTask({
    id: 1,
    title: "Learn JavaScript",
    priority: "High"
}));

console.log(manager.addTask({
    id: 2,
    title: "Learn React",
    priority: "Medium"
}));

console.log(manager.addTask({
    id: 3,
    title: "Learn Node.js",
    priority: "Low"
}));

console.log(manager.addTask({
    id: 4,
    title: "Learn MongoDB",
    priority: "High"
}));

console.log(manager.getAllTasks());


// 2. INVALID TASKS
console.log("========== INVALID TASKS ==========");

console.log(manager.addTask(null));

console.log(manager.addTask({
    id: 5,
    title: "",
    priority: "High"
}));

console.log(manager.addTask({
    id: 5,
    title: "   ",
    priority: "High"
}));

console.log(manager.addTask({
    id: "5",
    title: "Invalid ID",
    priority: "High"
}));

console.log(manager.addTask({
    id: 5,
    title: "Invalid Priority",
    priority: "Urgent"
}));


// 3. DUPLICATE ID
console.log("========== DUPLICATE ID ==========");

console.log(manager.addTask({
    id: 1,
    title: "Duplicate Task",
    priority: "Low"
}));


// 4. UPDATE TASK
console.log("========== UPDATE TASK ==========");

console.log(manager.updateTask(1, {
    title: "Master JavaScript",
    priority: "Medium"
}));

console.log(manager.getAllTasks());

console.log(manager.updateTask(10, {
    title: "Unknown Task"
}));


// 5. INVALID UPDATE
console.log("========== INVALID UPDATE ==========");

console.log(manager.updateTask(1, {
    title: ""
}));

console.log(manager.updateTask(1, {
    title: "   "
}));


// 6. COMPLETE TASK
console.log("========== COMPLETE TASK ==========");

console.log(manager.completeTask(1));

console.log(manager.completeTask(2));

console.log(manager.completeTask(100));

console.log(manager.getAllTasks());


// 7. COMPLETED TASKS
console.log("========== COMPLETED TASKS ==========");

console.log(manager.getCompletedTasks());


// 8. PENDING TASKS
console.log("========== PENDING TASKS ==========");

console.log(manager.getPendingTasks());


// 9. DELETE TASK
console.log("========== DELETE TASK ==========");

console.log(manager.deleteTask(3));

console.log(manager.getAllTasks());

console.log(manager.deleteTask(100));


// 10. GET ALL TASKS
console.log("========== ALL TASKS ==========");

console.log(manager.getAllTasks());


// 11. CLOSURE / DATA PRIVACY
console.log("========== DATA PRIVACY ==========");

console.log(manager.tasks);

console.log(manager.validPriorities);


// 12. CHECK RETURNED DATA IS A COPY
console.log("========== DATA COPY TEST ==========");

const copiedTasks = manager.getAllTasks();

copiedTasks[0].title = "Modified Outside";

console.log(manager.getAllTasks());