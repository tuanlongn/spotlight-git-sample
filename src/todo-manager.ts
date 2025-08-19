import * as fs from 'node:fs';
import * as path from 'node:path';

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
}

export class TodoManager {
  private todos: Todo[] = [];
  private dataFile: string;
  private nextId: number = 1;

  constructor() {
    this.dataFile = path.join(process.cwd(), 'todos.json');
    this.loadTodos();
  }

  private loadTodos(): void {
    try {
      if (fs.existsSync(this.dataFile)) {
        const data = fs.readFileSync(this.dataFile, 'utf8');
        const parsed = JSON.parse(data);
        this.todos = parsed.todos || [];
        this.nextId = parsed.nextId || 1;
        
        // Convert date strings back to Date objects
        this.todos.forEach(todo => {
          todo.createdAt = new Date(todo.createdAt);
        });
      }
    } catch (error) {
      console.error('Error loading todos:', error);
      this.todos = [];
      this.nextId = 1;
    }
  }

  private saveTodos(): void {
    try {
      const data = {
        todos: this.todos,
        nextId: this.nextId
      };
      fs.writeFileSync(this.dataFile, JSON.stringify(data, null, 2));
    } catch (error) {
      console.error('Error saving todos:', error);
    }
  }

  addTodo(text: string): Todo {
    const todo: Todo = {
      id: this.nextId++,
      text: text.trim(),
      completed: false,
      createdAt: new Date()
    };
    
    this.todos.push(todo);
    this.saveTodos();
    return todo;
  }

  getAllTodos(): Todo[] {
    return [...this.todos];
  }

  getTodoById(id: number): Todo | undefined {
    return this.todos.find(todo => todo.id === id);
  }

  completeTodo(index: number): boolean {
    if (index >= 0 && index < this.todos.length && this.todos[index]) {
      this.todos[index]!.completed = true;
      this.saveTodos();
      return true;
    }
    return false;
  }

  removeTodo(index: number): boolean {
    if (index >= 0 && index < this.todos.length) {
      this.todos.splice(index, 1);
      this.saveTodos();
      return true;
    }
    return false;
  }

  getCompletedTodos(): Todo[] {
    return this.todos.filter(todo => todo.completed);
  }

  getPendingTodos(): Todo[] {
    return this.todos.filter(todo => !todo.completed);
  }

  clearCompleted(): number {
    const completedCount = this.getCompletedTodos().length;
    this.todos = this.todos.filter(todo => !todo.completed);
    this.saveTodos();
    return completedCount;
  }

  getTodoCount(): { total: number; completed: number; pending: number } {
    const total = this.todos.length;
    const completed = this.getCompletedTodos().length;
    const pending = this.getPendingTodos().length;
    
    return { total, completed, pending };
  }

  updateTodo(index: number, newText: string): boolean {
    if (index >= 0 && index < this.todos.length && this.todos[index]) {
      this.todos[index]!.text = newText.trim();
      this.saveTodos();
      return true;
    }
    return false;
  }

  searchTodos(query: string): Todo[] {
    const searchTerm = query.toLowerCase();
    return this.todos.filter(todo => 
      todo.text.toLowerCase().includes(searchTerm)
    );
  }
}