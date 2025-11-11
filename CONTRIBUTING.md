# Contributing to NMS Secure API Gateway

First off, thank you for considering contributing to NMS Secure API Gateway! It's people like you that make this project better for everyone.

## 🎯 Ways to Contribute

### 🐛 Reporting Bugs

If you find a bug, please create an issue with:
- **Clear title** describing the bug
- **Steps to reproduce** the issue
- **Expected behavior** vs **Actual behavior**
- **Screenshots** (if applicable)
- **Environment details** (OS, Python version, browser)

**Example:**
```
Title: Login fails with special characters in password

Steps to reproduce:
1. Go to login page
2. Enter username: admin
3. Enter password: admin@123!
4. Click Login button

Expected: Should login successfully
Actual: Shows error "Invalid credentials"

Environment:
- OS: Windows 11
- Python: 3.11
- Browser: Chrome 120
```

### 💡 Suggesting Features

We love new ideas! To suggest a feature:
1. Check if it's already suggested in Issues
2. Create a new issue with `[Feature Request]` tag
3. Describe:
   - **What** the feature does
   - **Why** it's useful
   - **How** it might work
   - **Examples** of similar features elsewhere

### 📝 Improving Documentation

Documentation is crucial! You can help by:
- Fixing typos and grammar
- Adding examples
- Clarifying confusing sections
- Translating to other languages
- Creating video tutorials

### 🔧 Code Contributions

#### Getting Started

1. **Fork the repository**
   ```bash
   # Click "Fork" button on GitHub
   ```

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/nms-secure-api-gateway.git
   cd nms-secure-api-gateway
   ```

3. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

4. **Set up development environment**
   ```bash
   python -m venv venv
   venv\Scripts\activate  # Windows
   # source venv/bin/activate  # Linux/Mac
   pip install -r requirements.txt
   ```

#### Making Changes

1. **Write clean code**
   - Follow PEP 8 for Python
   - Use meaningful variable names
   - Add comments for complex logic
   - Keep functions small and focused

2. **Test your changes**
   - Test manually
   - Ensure no existing features break
   - Test on different browsers (for frontend)

3. **Update documentation**
   - Update README if adding features
   - Add comments in code
   - Update API docs if changing endpoints

4. **Commit your changes**
   ```bash
   git add .
   git commit -m "Add feature: your feature description"
   ```

#### Code Style Guidelines

**Python (Backend)**
```python
# Good
def get_device_status(device_id):
    """
    Retrieve the current status of a network device.
    
    Args:
        device_id (str): Unique identifier of the device
        
    Returns:
        dict: Device status information
    """
    # Implementation
    pass

# Bad
def gds(d):
    # What does this do?
    pass
```

**JavaScript (Frontend)**
```javascript
// Good
function fetchAlarms() {
    // Clear and descriptive
    const endpoint = '/api/fcaps/fault/alarms';
    return fetch(endpoint, {
        headers: getAuthHeaders()
    });
}

// Bad
function fa() {
    // Unclear and hard to maintain
    return fetch('/api/fcaps/fault/alarms');
}
```

**CSS**
```css
/* Good - organized and commented */
/* Login Page Styles */
.login-container {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border-radius: 20px;
}

/* Bad - messy and unclear */
.lc{background:rgba(255,255,255,.1);backdrop-filter:blur(10px)}
```

#### Pull Request Process

1. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

2. **Create Pull Request**
   - Go to original repository
   - Click "New Pull Request"
   - Select your branch
   - Fill in the template

3. **Pull Request Template**
   ```markdown
   ## Description
   Brief description of what this PR does
   
   ## Type of Change
   - [ ] Bug fix
   - [ ] New feature
   - [ ] Documentation update
   - [ ] Code refactoring
   
   ## Testing
   - [ ] Tested manually
   - [ ] All existing features work
   - [ ] Tested on multiple browsers (frontend changes)
   
   ## Screenshots (if applicable)
   Add screenshots here
   
   ## Additional Notes
   Any additional information
   ```

4. **Review Process**
   - Maintainer will review your code
   - May request changes
   - Make requested changes and push again
   - Once approved, PR will be merged!

### 🎨 Design Contributions

Designers are welcome to:
- Improve UI/UX
- Create new themes
- Design icons and graphics
- Suggest color schemes
- Improve accessibility

### 🧪 Testing

Help test the application:
- Test on different operating systems
- Test on different browsers
- Test with different screen sizes
- Report any issues found

## 📋 Development Guidelines

### Git Commit Messages

Use clear, descriptive commit messages:

**Good:**
```
✅ Add alarm filtering by severity
✅ Fix login button animation bug
✅ Update README with installation steps
✅ Refactor authentication middleware
```

**Bad:**
```
❌ Update
❌ Fix stuff
❌ Changes
❌ asdf
```

### Branch Naming

Use descriptive branch names:
```
feature/add-alarm-filtering
bugfix/fix-login-animation
docs/update-readme
refactor/cleanup-auth-code
```

### Issue Labels

We use these labels:
- `bug` - Something isn't working
- `enhancement` - New feature request
- `documentation` - Documentation improvements
- `good first issue` - Good for newcomers
- `help wanted` - Extra attention needed
- `question` - Further information requested

## 🤝 Code of Conduct

### Our Pledge

We pledge to make participation in our project a harassment-free experience for everyone, regardless of:
- Age
- Body size
- Disability
- Ethnicity
- Gender identity and expression
- Level of experience
- Nationality
- Personal appearance
- Race
- Religion
- Sexual identity and orientation

### Our Standards

**Positive behavior:**
- ✅ Using welcoming and inclusive language
- ✅ Being respectful of differing viewpoints
- ✅ Gracefully accepting constructive criticism
- ✅ Focusing on what is best for the community
- ✅ Showing empathy towards others

**Unacceptable behavior:**
- ❌ Trolling, insulting, or derogatory comments
- ❌ Personal or political attacks
- ❌ Public or private harassment
- ❌ Publishing others' private information
- ❌ Other unethical or unprofessional conduct

### Enforcement

Instances of unacceptable behavior may be reported by contacting the project team. All complaints will be reviewed and investigated promptly and fairly.

## 🎓 First Time Contributors

Welcome! Here's how to get started:

1. **Find a good first issue**
   - Look for issues labeled `good first issue`
   - These are simpler tasks perfect for learning

2. **Ask questions**
   - Comment on the issue if you need clarification
   - Don't be afraid to ask for help!

3. **Start small**
   - Fix typos in documentation
   - Improve code comments
   - Add examples to README

4. **Learn from feedback**
   - Code reviews are learning opportunities
   - Every expert was once a beginner

## 📚 Resources

- [GitHub Flow Guide](https://guides.github.com/introduction/flow/)
- [PEP 8 Style Guide](https://pep8.org/)
- [Markdown Guide](https://www.markdownguide.org/)
- [Git Tutorial](https://git-scm.com/docs/gittutorial)

## 🏆 Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Given credit in documentation
- Our eternal gratitude! 🙏

## ❓ Questions?

Have questions about contributing?
- Open an issue with `[Question]` tag
- Contact maintainer
- Check existing documentation

---

## Thank You! 🎉

Your contributions make this project better for everyone. Whether you're fixing a typo or adding a major feature, every contribution matters!

Happy coding! 💻✨
