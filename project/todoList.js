import { TodoItem } from './todoItem.js';

export class TodoList {
    constructor() {
        this.todos = [];
        this.todoListElement = document.getElementById('todoList');
        this.taskCountElement = document.getElementById('taskCount');
    }

    init() {
        // Load todos from localStorage
        const savedTodos = localStorage.getItem('todos');
        if (savedTodos) {
            this.todos = JSON.parse(savedTodos).map(todo => new TodoItem(todo.text, todo.completed));
        }
        this.render();
    }

    addTodo(text) {
        const todo = new TodoItem(text);
        this.todos.push(todo);
        this.saveToLocalStorage();
        this.render();
    }

    toggleTodo(index) {
        this.todos[index].toggleComplete();
        this.saveToLocalStorage();
        this.render();
    }

    deleteTodo(index) {
        this.todos.splice(index, 1);
        this.saveToLocalStorage();
        this.render();
    }

    clearCompleted() {
        this.todos = this.todos.filter(todo => !todo.completed);
        this.saveToLocalStorage();
        this.render();
    }

    saveToLocalStorage() {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    }

    render() {
        this.todoListElement.innerHTML = '';
        this.todos.forEach((todo, index) => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = todo.completed;
            checkbox.addEventListener('change', () => this.toggleTodo(index));
            
            const span = document.createElement('span');
            span.textContent = todo.text;
            
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.textContent = '×';
            deleteBtn.addEventListener('click', () => this.deleteTodo(index));
            
            li.appendChild(checkbox);
            li.appendChild(span);
            li.appendChild(deleteBtn);
            this.todoListElement.appendChild(li);
        });

        const activeCount = this.todos.filter(todo => !todo.completed).length;
        this.taskCountElement.textContent = `${activeCount} task${activeCount !== 1 ? 's' : ''} remaining`;
    }
}