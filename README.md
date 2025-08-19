# Advanced TODO CLI

An advanced command-line TODO management system built with TypeScript for professional use.

## Features

- ✅ Create new tasks
- 📋 Display all tasks
- ✔️ Complete tasks
- 🗑️ Delete tasks
- 📊 Task statistics
- 💾 Persistent storage in tasks.json
- 🎨 Beautiful CLI interface with colors

## Installation

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Run the application
npm start
```

## Usage

### Add a new todo
```bash
npm start add "Learn Git branching"
```

### List all todos
```bash
npm start list
# or
npm start ls
```

### Mark a todo as completed
```bash
npm start complete 1
```

### Remove a todo
```bash
npm start remove 1
# or
npm start rm 1
```

### Show help
```bash
npm start
```

## Development

```bash
# Run in development mode
npm run dev

# Run tests
npm test

# Lint code
npm run lint
```

## Project Structure

```
src/
├── index.ts          # Main CLI application
└── todo-manager.ts   # Todo management logic
```

## Git Training Exercise

This repository is designed for Git training exercises:

1. **Branch Management**: Practice creating and switching between branches
2. **Merge vs Rebase**: Learn different strategies for integrating changes
3. **Commit Scoping**: Understand how to make focused, atomic commits
4. **Pull Request Workflow**: Practice collaborative development

### Exercise Instructions

1. Clone this repository
2. Create a new feature branch from `main`
3. Make focused commits with clear messages
4. Create a Pull Request to merge your changes
5. Practice different merge strategies (merge commit vs rebase)

## License

MIT License - feel free to use this for educational purposes.