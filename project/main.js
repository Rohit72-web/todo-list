import { TodoList } from './todoList.js';
import { TodoItem } from './todoItem.js';

const todoList = new TodoList();

// DOM Elements
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTask');
const todoListElement = document.getElementById('todoList');
const taskCountElement = document.getElementById('taskCount');
const clearCompletedBtn = document.getElementById('clearCompleted');

// Event Listeners
addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});
clearCompletedBtn.addEventListener('click', () => todoList.clearCompleted());


const priorityInput = document.getElementById('priorityInput');
const dueDateInput = document.getElementById('dueDateInput');

function addTask() {
    const text = taskInput.value.trim();
    const priority = priorityInput.value;
    const dueDate = dueDateInput.value;
    if (text) {
        todoList.addTodo(text, priority, dueDate);
        taskInput.value = '';
        priorityInput.value = 'low';
        dueDateInput.value = '';
    }
}

// Initialize the app
todoList.init();