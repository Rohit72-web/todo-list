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

function addTask() {
    const text = taskInput.value.trim();
    if (text) {
        todoList.addTodo(text);
        taskInput.value = '';
    }
}

// Initialize the app
todoList.init();