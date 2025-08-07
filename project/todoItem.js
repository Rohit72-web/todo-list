export class TodoItem {
    constructor(text, priority = 'low', dueDate = '', completed = false) {
        this.text = text;
        this.priority = priority;
        this.dueDate = dueDate;
        this.completed = completed;
    }

    toggleComplete() {
        this.completed = !this.completed;
    }
}