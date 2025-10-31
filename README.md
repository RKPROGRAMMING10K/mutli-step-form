<div align="center">

# 🚀 Multi-Step Signup Form

### *A Modern, Beautiful & Fully Responsive Registration Experience*

![React](https://img.shields.io/badge/React-19.1.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7.1.7-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.16-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

[Live Demo](#) • [Report Bug](#) • [Request Feature](#)

</div>

---

## ✨ What Makes This Special?

This isn't just another signup form—it's a **complete user experience** designed with modern web standards, accessibility, and user delight in mind.

<div align="center">

### 🎯 **Three Simple Steps to Success**

**Step 1** → Personal Info | **Step 2** → Account Setup | **Step 3** → Review & Submit

</div>

---

## 🎥 Project Workflow

```mermaid
graph LR
    A[🏠 Start] --> B[📝 Step 1: Personal Info]
    B --> C{Valid?}
    C -->|Yes| D[🔐 Step 2: Account Details]
    C -->|No| B
    D --> E{Valid?}
    E -->|Yes| F[👀 Step 3: Review]
    E -->|No| D
    F --> G{Edit?}
    G -->|Yes| H[Go Back to Step 1 or 2]
    G -->|No| I[✅ Submit]
    H --> F
    I --> J[🎉 Success Screen]
```

### **User Journey:**

1. **Landing** → User sees an elegant form with progress indicator
2. **Step 1** → Enters personal information (Name, Email, Phone)
3. **Validation** → Real-time feedback on any errors
4. **Step 2** → Creates account credentials with password toggle
5. **Step 3** → Reviews all information with edit options
6. **Edit Anytime** → Click edit buttons to modify any section
7. **Submit** → Final submission with loading state
8. **Success** → Beautiful success screen with confetti emoji 🎉

---

## 🎨 Key Features

<table>
<tr>
<td width="50%">

### 🖼️ **Beautiful Design**
- Gradient background (Blue to Indigo)
- Modern card-based layout
- Smooth animations & transitions
- Professional color palette
- Glassmorphism effects

</td>
<td width="50%">

### 📱 **Fully Responsive**
- Mobile-first approach
- Adapts to all screen sizes
- Touch-friendly interactions
- 320px to 4K+ support
- Optimized layouts

</td>
</tr>
<tr>
<td width="50%">

### ✅ **Smart Validation**
- Real-time error checking
- Email format validation
- Phone number validation
- Password strength rules (6+ chars)
- Password matching
- Username format rules

</td>
<td width="50%">

### 🎯 **Excellent UX**
- Visual progress indicator
- Next/Back navigation
- Edit functionality on review
- Show/Hide password toggle
- Clear error messages with icons
- Success confirmation screen

</td>
</tr>
</table>

---

## 🚀 Quick Start

### **Prerequisites**

Make sure you have the following installed:
- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** or **yarn** - Comes with Node.js

### **📥 Clone the Repository**

```bash
# Clone this repository
git clone https://github.com/RKPROGRAMMING10K/mutli-step-form.git

# Navigate to project directory
cd multi-step-form
```

### **📦 Installation**

```bash
# Install all dependencies (latest versions)
npm install

# This will install:
# ✓ React 19.1.1
# ✓ Vite 7.1.7
# ✓ Tailwind CSS 4.1.16
# ✓ All required dependencies
```

### **🎬 Run the Application**

```bash
# Start development server
npm run dev

# Open your browser and visit:
# http://localhost:5173
```

### **🏗️ Build for Production**

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

---

## 📂 Project Structure

```
multi-step-form/
│
├── 📁 src/
│   ├── 📁 components/
│   │   ├── ProgressIndicator.jsx       # Visual stepper with animations
│   │   ├── Step1PersonalInfo.jsx       # Personal information form
│   │   ├── Step2AccountDetails.jsx     # Account setup with password toggle
│   │   ├── Step3Review.jsx             # Review screen with edit options
│   │   └── SuccessScreen.jsx           # Success celebration screen
│   │
│   ├── App.jsx                          # Main app logic & state management
│   ├── index.css                        # Tailwind & custom styles
│   └── main.jsx                         # React entry point
│
├── 📄 index.html                        # HTML template
├── 📄 tailwind.config.js                # Tailwind configuration
├── 📄 vite.config.js                    # Vite configuration
├── 📄 package.json                      # Dependencies & scripts
└── 📄 README.md                         # You are here!
```

---

## 🎮 How to Use

### **For End Users:**

1. **Fill Personal Info** - Enter your name, email, and phone number
2. **Create Account** - Choose a username and secure password
3. **Review Details** - Check everything is correct
4. **Edit if Needed** - Click edit buttons to modify any step
5. **Submit** - Click submit when you're happy with everything
6. **Success!** - See your confirmation and account details

### **For Developers:**

1. Clone the repository
2. Install dependencies with `npm install`
3. Run `npm run dev` to start development
4. Modify components in the `src/components/` folder
5. Customize styles in `tailwind.config.js`
6. Build with `npm run build` when ready

---

## 🛠️ Tech Stack Details

| Technology | Version | Purpose |
|-----------|---------|---------|
| **React** | 19.1.1 | UI Framework - Latest version with all new features |
| **Vite** | 7.1.7 | Build Tool - Lightning-fast HMR & optimized builds |
| **Tailwind CSS** | 4.1.16 | Styling - Utility-first CSS with custom config |
| **@tailwindcss/vite** | Latest | Vite Plugin - Seamless Tailwind integration |
| **PostCSS** | 8.5.6 | CSS Processing - Enhanced CSS features |

---

## 🎨 Design System

### **Color Palette**
- **Primary**: Blue (#2563EB) - Buttons, progress, links
- **Success**: Green (#10B981) - Success states
- **Error**: Red (#EF4444) - Error messages
- **Gray Scale**: Tailwind's default gray palette

### **Typography**
- **Headings**: Bold (700 weight)
- **Body**: Regular (400 weight)
- **Labels**: Semibold (600 weight)

### **Spacing**
- Consistent 4px base unit
- Responsive padding and margins
- Perfect vertical rhythm

---

## ✅ Validation Rules

| Field | Rules |
|-------|-------|
| **Full Name** | Required, min 2 characters |
| **Email** | Required, valid email format |
| **Phone** | Required, min 10 digits |
| **Username** | Required, min 3 characters, alphanumeric + underscore |
| **Password** | Required, min 6 characters |
| **Confirm Password** | Required, must match password |

---

## 📱 Browser Support

| Browser | Supported Versions |
|---------|-------------------|
| Chrome | ✅ Latest |
| Firefox | ✅ Latest |
| Safari | ✅ Latest |
| Edge | ✅ Latest |
| Mobile Safari | ✅ iOS 12+ |
| Chrome Mobile | ✅ Latest |

---

## 🤝 Contributing

Contributions are what make the open-source community amazing! Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

Distributed under the **MIT License**. See `LICENSE` file for more information.

---

## 🌟 Show Your Support

If you found this project helpful, please consider giving it a ⭐️!

---

## 📧 Contact

**Project Link:** [https://github.com/RKPROGRAMMING10K/multi-step-form](https://github.com/RKPROGRAMMING10K/multi-step-form)

---

<div align="center">

### Made with ❤️ using React, Vite & Tailwind CSS

**Happy Coding!** 🚀

</div>
