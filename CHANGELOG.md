# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Update command to modify existing todo text
- Search command to find todos by query text
- Clear command to remove all completed todos
- Stats command to show todo statistics with completion rate
- Comprehensive unit tests for TodoManager class
- updateTodo method in TodoManager
- searchTodos method in TodoManager
- Better CLI formatting with emojis and colors

### Changed
- Improved user experience with enhanced CLI interface
- Better error handling and validation

### Fixed
- Input validation for todo operations
- Proper handling of edge cases in todo management

## [1.0.0] - 2024-01-XX

### Added
- Initial project setup with TypeScript configuration
- Basic TODO application with CLI interface
- TodoManager class for todo operations
- File-based persistence with JSON storage
- Basic commands: add, list, complete, remove
- Git repository setup for training purposes
- README with usage instructions and Git training guide
- .gitignore for Node.js and TypeScript projects

### Features
- Add new todos with automatic ID assignment
- List all todos with status indicators
- Mark todos as completed
- Remove todos by index
- Persistent storage in JSON file
- Colorful CLI interface with chalk
- Command-line argument parsing with commander

### Development
- TypeScript configuration with strict mode
- Package.json with proper dependencies
- Project structure following best practices