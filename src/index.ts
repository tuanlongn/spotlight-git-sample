#!/usr/bin/env node

import { Command } from 'commander';
import * as chalk from 'chalk';
import { TodoManager, Todo } from './todo-manager';

const program = new Command();
const todoManager = new TodoManager();

program
  .name('todo-cli')
  .description('An advanced TODO management system with TypeScript')
  .version('2.0.0');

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

if (process.argv.length === 2) {
  program.outputHelp();
} else {
  program.parse();
}

export default program;
program
  .command('status')
  .description('Show todo statistics')
  .action(() => {
    const todos = todoManager.getAllTodos();
    const completed = todos.filter(t => t.completed).length;
    const pending = todos.length - completed;
    console.log(chalk.blue.bold('\n📊 TODO Statistics:'));
    console.log(`Total: ${todos.length}`);
    console.log(`Completed: ${chalk.green(completed)}`);
    console.log(`Pending: ${chalk.red(pending)}`);
  });
