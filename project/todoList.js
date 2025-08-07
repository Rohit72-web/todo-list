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
            this.todos = JSON.parse(savedTodos).map(todo => new TodoItem(
                todo.text,
                todo.priority || 'low',
                todo.dueDate || '',
                todo.completed
            ));
        }
        this.render();
    }

    addTodo(text, priority = 'low', dueDate = '') {
        const todo = new TodoItem(text, priority, dueDate);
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
            li.className = `todo-item ${todo.completed ? 'completed' : ''} priority-${todo.priority}`;

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = todo.completed;
            checkbox.addEventListener('change', () => this.toggleTodo(index));

            const span = document.createElement('span');
            span.textContent = todo.text;

            // Priority badge
            const priorityBadge = document.createElement('span');
            priorityBadge.className = `priority-badge ${todo.priority}`;
            priorityBadge.textContent = todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1);

            // Due date
            const dueDateSpan = document.createElement('span');
            dueDateSpan.className = 'due-date';
            if (todo.dueDate) {
                const due = new Date(todo.dueDate);
                const now = new Date();
                dueDateSpan.textContent = `Due: ${due.toLocaleDateString()}`;
                if (!todo.completed && due < now.setHours(0,0,0,0)) {
                    dueDateSpan.classList.add('overdue');
                }
            }

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.textContent = '×';
            deleteBtn.addEventListener('click', () => this.deleteTodo(index));

            li.appendChild(checkbox);
            li.appendChild(span);
            li.appendChild(priorityBadge);
            li.appendChild(dueDateSpan);
            li.appendChild(deleteBtn);
            this.todoListElement.appendChild(li);
        });

        const activeCount = this.todos.filter(todo => !todo.completed).length;
        this.taskCountElement.textContent = `${activeCount} task${activeCount !== 1 ? 's' : ''} remaining`;
    }
}