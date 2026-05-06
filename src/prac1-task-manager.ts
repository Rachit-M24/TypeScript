type Task = {
  readonly id: number;
  title: string;
  description: string;
  completed: boolean;
};

type TaskInput = {
  title: string;
  description: string;
};

type Tasks = Task[];

const tasks: Tasks = [];
function getAllTasks(): Tasks {
  return tasks;
}

function addTasks(tasks: Tasks, taskInput: TaskInput): Task {
  const newTask: Task = {
    id: tasks.length + 1,
    title: taskInput.title,
    description: taskInput.description,
    completed: false,
  };
  tasks.push(newTask);
  return newTask;
}

function markTaskAsCompleted(tasks: Tasks, taskId: number): Task | string {
  const task = tasks.find((task) => task.id === taskId);
  if (task) {
    task.completed = true;
    return task;
  } else {
    return `Task with id ${taskId} not found.`;
  }
}

function deleteTask(tasks:Tasks, taskId:number): string {
    const task = tasks.find(t => t.id === taskId);
    if(task){
        tasks.splice(tasks.indexOf(task), 1);
        return `Task with id ${taskId} deleted.`;
    } else {
        return `Task with id ${taskId} not found.`;
    }
}

console.log(addTasks(tasks, { title: "Task 1", description: "Description 1" }));
console.log(addTasks(tasks, { title: "Task 2", description: "Description 2" }));
console.log(addTasks(tasks, { title: "Task 3", description: "Description 3" }));
console.log(getAllTasks());
console.log(markTaskAsCompleted(tasks, 1));
console.log(deleteTask(tasks,1));