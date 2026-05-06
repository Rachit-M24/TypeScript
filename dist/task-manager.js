"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const tasks = [];
function getAllTasks() {
    return tasks;
}
function addTasks(tasks, taskInput) {
    const newTask = {
        id: tasks.length + 1,
        title: taskInput.title,
        description: taskInput.description,
        completed: false,
    };
    tasks.push(newTask);
    return newTask;
}
function markTaskAsCompleted(tasks, taskId) {
    const task = tasks.find((task) => task.id === taskId);
    if (task) {
        task.completed = true;
        return task;
    }
    else {
        return `Task with id ${taskId} not found.`;
    }
}
function deleteTask(tasks, taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        tasks.splice(tasks.indexOf(task), 1);
        return `Task with id ${taskId} deleted.`;
    }
    else {
        return `Task with id ${taskId} not found.`;
    }
}
console.log(addTasks(tasks, { title: "Task 1", description: "Description 1" }));
console.log(addTasks(tasks, { title: "Task 2", description: "Description 2" }));
console.log(addTasks(tasks, { title: "Task 3", description: "Description 3" }));
console.log(getAllTasks());
console.log(markTaskAsCompleted(tasks, 1));
console.log(deleteTask(tasks, 1));
//# sourceMappingURL=task-manager.js.map