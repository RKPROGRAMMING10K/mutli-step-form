# 🤝 Contributing to Multi-Step Form

First off, thank you for considering contributing to Multi-Step Form! It's people like you that make this project great.

## 🌟 How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates. When you create a bug report, include as many details as possible:

- **Clear title** - Use a descriptive title
- **Steps to reproduce** - Detailed steps to reproduce the issue
- **Expected behavior** - What you expected to happen
- **Actual behavior** - What actually happened
- **Screenshots** - If applicable
- **Environment** - OS, Browser, Node version, etc.

### Suggesting Enhancements

Enhancement suggestions are welcome! Please provide:

- **Clear description** - Describe the enhancement in detail
- **Use case** - Explain why this enhancement would be useful
- **Examples** - Show examples from other projects if applicable

### Pull Requests

1. **Fork the repository** and create your branch from `main`
2. **Make your changes** following the code style guidelines
3. **Test your changes** thoroughly
4. **Update documentation** if needed
5. **Write clear commit messages**
6. **Submit a pull request**

## 💻 Development Process

### Setting Up Your Development Environment

```bash
# Fork and clone the repository
git clone https://github.com/yourusername/multi-step-form.git
cd multi-step-form

# Install dependencies
npm install

# Start development server
npm run dev
```

### Code Style Guidelines

- Use **2 spaces** for indentation
- Follow **ESLint** rules (already configured)
- Use **meaningful variable names**
- Add **comments** for complex logic
- Keep components **small and focused**
- Use **functional components** with hooks

### Component Guidelines

```jsx
// Good ✅
const MyComponent = ({ prop1, prop2 }) => {
  const [state, setState] = useState(initialValue);
  
  return (
    <div className="container">
      {/* Component content */}
    </div>
  );
};

export default MyComponent;
```

### Commit Message Guidelines

Follow conventional commits:

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

Examples:
```
feat: add password strength indicator
fix: resolve form validation bug on step 2
docs: update installation instructions
```

## 🧪 Testing

Before submitting a PR, ensure:

- [ ] Code runs without errors
- [ ] All form validations work correctly
- [ ] Navigation between steps is smooth
- [ ] Edit functionality works as expected
- [ ] Responsive design is maintained
- [ ] No console errors or warnings

## 📋 Pull Request Checklist

- [ ] Code follows project style guidelines
- [ ] Self-review of code completed
- [ ] Comments added for complex code
- [ ] Documentation updated if needed
- [ ] No new warnings or errors
- [ ] Tested on multiple browsers
- [ ] Mobile responsiveness verified

## 🎯 Priority Areas

We especially welcome contributions in these areas:

- **Accessibility** improvements (ARIA labels, keyboard navigation)
- **Performance** optimizations
- **Test coverage** - Unit and integration tests
- **Documentation** - Tutorials, examples, guides
- **Internationalization** - Multi-language support
- **New features** - Form field types, validation rules

## 💬 Questions?

Feel free to open an issue with the `question` label if you have any questions about contributing.

## 📜 Code of Conduct

Be respectful, inclusive, and professional. We're all here to learn and build great software together!

---

Thank you for contributing! 🎉
