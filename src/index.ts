#!/usr/bin/env node

import { Command } from 'commander';
import * as chalk from 'chalk';
import { TodoManager, Todo } from './todo-manager';

const program = new Command();
const todoManager = new TodoManager();

program
  .name('todo-app')
  .description('A simple TODO application built with TypeScript')
  .version('1.0.0');

program
  .command('list')
  .alias('ls')
  .description('List all todos')
  .action(() => {
    const todos = todoManager.getAllTodos();
    if (todos.length === 0) {
      console.log(chalk.yellow('📝 No todos found. Add some with "todo add <task>"'));
      return;
    }
    
    console.log(chalk.blue.bold('\n📋 Your TODO List:'));
    todos.forEach((todo: Todo, index: number) => {
      const status = todo.completed ? chalk.green('✅') : chalk.red('❌');
      const text = todo.completed ? chalk.strikethrough(todo.text) : todo.text;
      console.log(`${index + 1}. ${status} ${text}`);
    });
    console.log('');
  });

program
  .command('add <task>')
  .description('Add a new todo')
  .action((task: string) => {
    todoManager.addTodo(task);
    console.log(chalk.green(`✅ Added: "${task}"`));
  });

program
  .command('complete <id>')
  .description('Mark a todo as completed')
  .action((id: string) => {
    const todoId = parseInt(id) - 1;
    const success = todoManager.completeTodo(todoId);
    if (success) {
      console.log(chalk.green(`🎉 Todo #${id} marked as completed!`));
    } else {
      console.log(chalk.red(`❌ Todo #${id} not found`));
    }
  });

program
  .command('remove <id>')
  .alias('rm')
  .description('Remove a todo')
  .action((id: string) => {
    const todoId = parseInt(id) - 1;
    const success = todoManager.removeTodo(todoId);
    if (success) {
      console.log(chalk.yellow(`🗑️ Todo #${id} removed`));
    } else {
      console.log(chalk.red(`❌ Todo #${id} not found`));
    }
  });

program
  .command('update <id> <text>')
  .description('Update a todo text')
  .action((id: string, text: string) => {
    const todoId = parseInt(id) - 1;
    const success = todoManager.updateTodo(todoId, text);
    if (success) {
      console.log(chalk.blue(`📝 Todo #${id} updated to: "${text}"`));
    } else {
      console.log(chalk.red(`❌ Todo #${id} not found`));
    }
  });

program
  .command('search <query>')
  .description('Search todos by text')
  .action((query: string) => {
    const results = todoManager.searchTodos(query);
    if (results.length === 0) {
      console.log(chalk.yellow(`🔍 No todos found matching "${query}"`));
      return;
    }
    
    console.log(chalk.blue.bold(`\n🔍 Search results for "${query}":`));
    results.forEach((todo, index) => {
      const status = todo.completed ? chalk.green('✅') : chalk.red('❌');
      const text = todo.completed ? chalk.strikethrough(todo.text) : todo.text;
      console.log(`${index + 1}. ${status} ${text} (ID: ${todo.id})`);
    });
    console.log('');
  });

program
  .command('clear')
  .description('Clear all completed todos')
  .action(() => {
    const clearedCount = todoManager.clearCompleted();
    if (clearedCount > 0) {
      console.log(chalk.green(`🧹 Cleared ${clearedCount} completed todo(s)`));
    } else {
      console.log(chalk.yellow('📝 No completed todos to clear'));
    }
  });

program
  .command('stats')
  .description('Show todo statistics')
  .action(() => {
    const stats = todoManager.getTodoCount();
    console.log(chalk.blue.bold('\n📊 Todo Statistics:'));
    console.log(`Total: ${chalk.cyan(stats.total)}`);
    console.log(`Completed: ${chalk.green(stats.completed)}`);
    console.log(`Pending: ${chalk.yellow(stats.pending)}`);
    
    if (stats.total > 0) {
      const completionRate = Math.round((stats.completed / stats.total) * 100);
      console.log(`Completion Rate: ${chalk.magenta(completionRate + '%')}`);
    }
    console.log('');
  });

if (process.argv.length === 2) {
  program.outputHelp();
} else {
  program.parse();
}

export default program;