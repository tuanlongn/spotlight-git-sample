import { TodoManager, Todo } from './todo-manager';
import * as fs from 'node:fs';
import * as path from 'node:path';

// Mock fs module for testing
jest.mock('node:fs');
const mockedFs = fs as jest.Mocked<typeof fs>;

describe('TodoManager', () => {
  let todoManager: TodoManager;
  const testDataFile = path.join(process.cwd(), 'todos.json');

  beforeEach(() => {
    // Reset mocks
    jest.clearAllMocks();
    
    // Mock fs.existsSync to return false (no existing file)
    mockedFs.existsSync.mockReturnValue(false);
    
    // Create new instance
    todoManager = new TodoManager();
  });

  describe('addTodo', () => {
    it('should add a new todo', () => {
      const todoText = 'Test todo';
      const todo = todoManager.addTodo(todoText);
      
      expect(todo.text).toBe(todoText);
      expect(todo.completed).toBe(false);
      expect(todo.id).toBe(1);
      expect(todo.createdAt).toBeInstanceOf(Date);
    });

    it('should trim whitespace from todo text', () => {
      const todo = todoManager.addTodo('  Test todo  ');
      expect(todo.text).toBe('Test todo');
    });

    it('should assign incremental IDs', () => {
      const todo1 = todoManager.addTodo('First todo');
      const todo2 = todoManager.addTodo('Second todo');
      
      expect(todo1.id).toBe(1);
      expect(todo2.id).toBe(2);
    });
  });

  describe('getAllTodos', () => {
    it('should return empty array when no todos', () => {
      const todos = todoManager.getAllTodos();
      expect(todos).toEqual([]);
    });

    it('should return all todos', () => {
      todoManager.addTodo('First todo');
      todoManager.addTodo('Second todo');
      
      const todos = todoManager.getAllTodos();
      expect(todos).toHaveLength(2);
      expect(todos[0].text).toBe('First todo');
      expect(todos[1].text).toBe('Second todo');
    });
  });

  describe('completeTodo', () => {
    it('should mark todo as completed', () => {
      todoManager.addTodo('Test todo');
      const success = todoManager.completeTodo(0);
      
      expect(success).toBe(true);
      const todos = todoManager.getAllTodos();
      expect(todos[0].completed).toBe(true);
    });

    it('should return false for invalid index', () => {
      const success = todoManager.completeTodo(0);
      expect(success).toBe(false);
    });
  });

  describe('removeTodo', () => {
    it('should remove todo at index', () => {
      todoManager.addTodo('First todo');
      todoManager.addTodo('Second todo');
      
      const success = todoManager.removeTodo(0);
      
      expect(success).toBe(true);
      const todos = todoManager.getAllTodos();
      expect(todos).toHaveLength(1);
      expect(todos[0].text).toBe('Second todo');
    });

    it('should return false for invalid index', () => {
      const success = todoManager.removeTodo(0);
      expect(success).toBe(false);
    });
  });

  describe('updateTodo', () => {
    it('should update todo text', () => {
      todoManager.addTodo('Original text');
      const success = todoManager.updateTodo(0, 'Updated text');
      
      expect(success).toBe(true);
      const todos = todoManager.getAllTodos();
      expect(todos[0].text).toBe('Updated text');
    });

    it('should trim whitespace from updated text', () => {
      todoManager.addTodo('Original text');
      todoManager.updateTodo(0, '  Updated text  ');
      
      const todos = todoManager.getAllTodos();
      expect(todos[0].text).toBe('Updated text');
    });

    it('should return false for invalid index', () => {
      const success = todoManager.updateTodo(0, 'New text');
      expect(success).toBe(false);
    });
  });

  describe('searchTodos', () => {
    beforeEach(() => {
      todoManager.addTodo('Learn TypeScript');
      todoManager.addTodo('Practice Git');
      todoManager.addTodo('Build TODO app');
    });

    it('should find todos by text content', () => {
      const results = todoManager.searchTodos('Git');
      expect(results).toHaveLength(1);
      expect(results[0].text).toBe('Practice Git');
    });

    it('should be case insensitive', () => {
      const results = todoManager.searchTodos('typescript');
      expect(results).toHaveLength(1);
      expect(results[0].text).toBe('Learn TypeScript');
    });

    it('should return empty array when no matches', () => {
      const results = todoManager.searchTodos('Python');
      expect(results).toEqual([]);
    });
  });

  describe('getTodoCount', () => {
    it('should return correct counts', () => {
      todoManager.addTodo('First todo');
      todoManager.addTodo('Second todo');
      todoManager.completeTodo(0);
      
      const stats = todoManager.getTodoCount();
      expect(stats.total).toBe(2);
      expect(stats.completed).toBe(1);
      expect(stats.pending).toBe(1);
    });
  });

  describe('clearCompleted', () => {
    it('should remove all completed todos', () => {
      todoManager.addTodo('First todo');
      todoManager.addTodo('Second todo');
      todoManager.addTodo('Third todo');
      
      todoManager.completeTodo(0);
      todoManager.completeTodo(2);
      
      const clearedCount = todoManager.clearCompleted();
      
      expect(clearedCount).toBe(2);
      const todos = todoManager.getAllTodos();
      expect(todos).toHaveLength(1);
      expect(todos[0].text).toBe('Second todo');
    });
  });
});