# Contributing to Fullstack Template

Thank you for your interest in contributing to the Fullstack Template! This document provides guidelines and instructions for contributing.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Making Changes](#making-changes)
- [Testing](#testing)
- [Submitting Changes](#submitting-changes)
- [Coding Standards](#coding-standards)
- [Project Structure](#project-structure)

## Code of Conduct

This project adheres to a code of conduct. By participating, you are expected to uphold this code. Please report unacceptable behavior to the project maintainers.

## Getting Started

1. Fork the repository on GitHub
2. Clone your fork locally
3. Create a new branch for your feature or bug fix
4. Make your changes
5. Test your changes
6. Submit a pull request

## Development Setup

### Prerequisites

- Node.js 18+
- npm 9+
- Docker and Docker Compose
- Git

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/fullstack-template.git
   cd fullstack-template
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment**
   ```bash
   npm run setup
   ```

4. **Start development**
   ```bash
   npm run dev
   ```

## Making Changes

### Branch Naming

Use descriptive branch names:
- `feature/add-user-management`
- `fix/authentication-bug`
- `docs/update-readme`
- `refactor/api-structure`

### Commit Messages

Follow conventional commit format:
```
type(scope): description

[optional body]

[optional footer]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

Examples:
```
feat(auth): add password reset functionality
fix(api): resolve user authentication issue
docs(readme): update installation instructions
```

## Testing

### Running Tests

```bash
# All tests
npm run test

# Specific package
npm run test --workspace=frontend
npm run test --workspace=backend
npm run test --workspace=@fullstack-template/shared

# With coverage
npm run test:coverage

# E2E tests
npm run test:e2e --workspace=backend
```

### Writing Tests

- Write unit tests for all new functions and components
- Write integration tests for API endpoints
- Update existing tests when modifying functionality
- Aim for high test coverage (>80%)

### Test Structure

```javascript
describe('Component/Function Name', () => {
  describe('method/functionality', () => {
    it('should do something specific', () => {
      // Test implementation
    });
  });
});
```

## Submitting Changes

### Pull Request Process

1. **Update documentation** if needed
2. **Add tests** for new functionality
3. **Ensure all tests pass**
4. **Update CHANGELOG.md** if applicable
5. **Create pull request** with descriptive title and description

### Pull Request Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tests pass locally
- [ ] Added tests for new functionality
- [ ] Manual testing completed

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No breaking changes (or breaking changes documented)
```

## Coding Standards

### TypeScript/JavaScript

- Use TypeScript for all new code
- Follow ESLint and Prettier configurations
- Use meaningful variable and function names
- Add JSDoc comments for public APIs
- Prefer functional programming patterns
- Use async/await over Promises

### React

- Use functional components with hooks
- Follow React best practices
- Use TypeScript for prop types
- Implement proper error boundaries
- Optimize performance when needed

### NestJS

- Follow NestJS best practices
- Use dependency injection
- Implement proper error handling
- Use DTOs for validation
- Document APIs with Swagger

### Database

- Use Prisma for database operations
- Write migrations for schema changes
- Follow database naming conventions
- Add proper indexes for performance

### Styling

- Use consistent formatting (Prettier)
- Follow existing code patterns
- Keep functions small and focused
- Use meaningful names
- Add comments for complex logic

## Project Structure

### Monorepo Layout

```
fullstack-template/
├── apps/
│   ├── frontend/    # React application
│   └── backend/     # NestJS API
├── packages/
│   └── shared/      # Shared types and utilities
├── nginx/           # Nginx configuration
└── scripts/         # Build and deployment scripts
```

### Adding New Packages

1. Create package directory in `packages/`
2. Add `package.json` with proper workspace configuration
3. Update root `package.json` workspaces
4. Update Turborepo configuration if needed

### Adding New Apps

1. Create app directory in `apps/`
2. Follow existing structure and patterns
3. Update Docker configurations
4. Update CI/CD workflows

## Documentation

### README Updates

- Keep README.md current with changes
- Update setup instructions if needed
- Add new features to feature list
- Update screenshots if UI changes

### API Documentation

- Update Swagger documentation for API changes
- Add examples for new endpoints
- Document error responses
- Keep postman collections updated

### Code Documentation

- Add JSDoc comments for public functions
- Document complex algorithms
- Add inline comments for unclear code
- Update type definitions

## Release Process

### Versioning

We use [Semantic Versioning](https://semver.org/):
- MAJOR: Breaking changes
- MINOR: New features (backward compatible)
- PATCH: Bug fixes (backward compatible)

### Release Steps

1. Update version numbers
2. Update CHANGELOG.md
3. Create release branch
4. Run full test suite
5. Create GitHub release
6. Deploy to staging/production

## Getting Help

### Resources

- [Project Documentation](README.md)
- [API Documentation](http://localhost:3001/docs)
- [GitHub Issues](https://github.com/yourusername/fullstack-template/issues)

### Communication

- Create GitHub issues for bugs and feature requests
- Use discussions for questions and ideas
- Contact maintainers for security issues

## Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- GitHub contributors page

Thank you for contributing to the Fullstack Template! 🚀