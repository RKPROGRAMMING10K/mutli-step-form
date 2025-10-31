# ⚡ Quick Start Guide

Get up and running in less than 2 minutes!

## 📥 Installation (30 seconds)

```bash
# Clone the repository
git clone https://github.com/yourusername/multi-step-form.git

# Navigate to directory
cd multi-step-form

# Install dependencies
npm install
```

## 🚀 Run (10 seconds)

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser. Done! 🎉

---

## 🎨 Quick Customization

### Change Colors

**File:** `tailwind.config.js`

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        500: '#YOUR_COLOR', // Change primary color
        600: '#YOUR_COLOR', // Change button color
      }
    }
  }
}
```

### Modify Validation Rules

**File:** `src/App.jsx`

```javascript
// Password length
if (formData.password.length < 8) { // Change from 6 to 8
  newErrors.password = 'Password must be at least 8 characters';
}

// Phone validation
if (formData.phone.replace(/\D/g, '').length < 11) { // Change from 10 to 11
  newErrors.phone = 'Please enter a valid phone number';
}
```

### Add New Form Fields

**Step 1:** Add to state in `App.jsx`
```javascript
const [formData, setFormData] = useState({
  // ... existing fields
  country: '', // New field
});
```

**Step 2:** Add input in component (e.g., `Step1PersonalInfo.jsx`)
```jsx
<input
  type="text"
  name="country"
  value={formData.country}
  onChange={handleChange}
  className="input-field"
/>
```

**Step 3:** Add validation
```javascript
if (!formData.country) {
  newErrors.country = 'Country is required';
}
```

---

## 📂 Key Files

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main logic, state, validation |
| `src/components/Step1PersonalInfo.jsx` | Step 1 form |
| `src/components/Step2AccountDetails.jsx` | Step 2 form |
| `src/components/Step3Review.jsx` | Review screen |
| `src/index.css` | Global styles |
| `tailwind.config.js` | Design system |

---

## 🛠️ Common Tasks

### Change Step Titles
Edit the component files:
- `Step1PersonalInfo.jsx` - Line 8
- `Step2AccountDetails.jsx` - Line 11
- `Step3Review.jsx` - Line 27

### Adjust Progress Labels
**File:** `src/components/ProgressIndicator.jsx` (Lines 4-8)

### Modify Success Message
**File:** `src/components/SuccessScreen.jsx` (Lines 23-26)

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Use different port
npm run dev -- --port 3000
```

### Dependencies Issues
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Clear cache and rebuild
npm run build -- --force
```

---

## 📚 Need More Help?

- 📖 Read the full [README.md](README.md)
- 🤝 Check [CONTRIBUTING.md](CONTRIBUTING.md)
- 🐛 [Report an issue](https://github.com/yourusername/multi-step-form/issues)

---

**Happy coding!** 🚀
