# TODO TypeScript App

A simple command-line TODO application built with TypeScript for Git training purposes.

## Features

- ✅ Add new todos
- 📋 List all todos
- ✔️ Mark todos as completed
- 🗑️ Remove todos
- 💾 Persistent storage in JSON file
- 🎨 Colorful CLI interface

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

This repository is designed for Git training exercises focusing on **merge vs rebase strategies** and **proper commit scoping**.

### Learning Objectives

1. **Branch Management**: Practice creating and switching between branches
2. **Merge vs Rebase**: Learn different strategies for integrating changes
3. **Commit Scoping**: Understand how to make focused, atomic commits
4. **Pull Request Workflow**: Practice collaborative development
5. **Conflict Resolution**: Handle merge conflicts properly
6. **Code Review**: Review changes before merging

### Current Repository State

- **main branch**: Contains basic TODO app setup
- **feature/A branch**: Contains advanced features (update, search, clear, stats, tests)

### Exercise Instructions

#### Scenario 1: Merge Strategy Practice

1. **Examine the branches**:
   ```bash
   git log --oneline --graph --all
   git diff main..feature/A
   ```

2. **Practice Merge Commit**:
   ```bash
   git checkout main
   git merge feature/A
   # This creates a merge commit preserving branch history
   ```

3. **Reset and Practice Rebase**:
   ```bash
   git reset --hard HEAD~1  # Undo the merge
   git checkout feature/A
   git rebase main
   git checkout main
   git merge feature/A  # This will be a fast-forward merge
   ```

#### Scenario 2: Conflict Resolution

1. **Create conflicting changes** on both branches
2. **Practice resolving conflicts** during merge/rebase
3. **Learn when to use merge vs rebase**

#### Scenario 3: Commit Scoping Analysis

Examine the commits in `feature/A` branch:
- Each commit has a **clear scope** (feat, test, docs)
- Each commit is **atomic** (single responsibility)
- Commit messages follow **conventional commits** format

```bash
git log feature/A --oneline
# ae820f7 test: add comprehensive unit tests for TodoManager
# cca7273 feat(cli): add advanced CLI commands  
# 0c6083b feat(todo-manager): add update and search functionality
```

### Discussion Points

1. **When to use Merge vs Rebase?**
   - Merge: Preserves branch history, good for feature branches
   - Rebase: Creates linear history, good for keeping main clean

2. **Commit Message Best Practices**:
   - Use conventional commits format
   - Keep commits atomic and focused
   - Include scope when relevant

3. **Branch Strategy**:
   - Feature branches for new functionality
   - Regular updates from main to avoid conflicts
   - Code review before merging

### Advanced Exercises

1. **Interactive Rebase**: Practice squashing and editing commits
2. **Cherry-picking**: Select specific commits to apply
3. **Bisect**: Find bugs using git bisect
4. **Hooks**: Set up pre-commit hooks for code quality

## License

MIT License - feel free to use this for educational purposes.