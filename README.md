<div align="center">

# 🚀 Employee Management System

### A Modern, Feature-Rich Task & Employee Management Platform

[![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.2+-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3+-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

**[Live Demo](https://your-demo-link.com)** • **[Report Bug](https://github.com/yourusername/repo/issues)** • **[Request Feature](https://github.com/yourusername/repo/issues)**

---

</div>

## ✨ Overview

Employee Management System is a **cutting-edge web application** that revolutionizes how organizations manage tasks and employee workflows. Built with modern technologies and featuring a stunning UI with glass-morphism effects, gradient animations, and real-time task tracking capabilities.

Perfect for teams looking to streamline their task management process with an intuitive, visually appealing interface that makes work management feel effortless.

## 🎯 Key Features

<table>
  <tr>
    <td width="50%">

### 👑 Admin Dashboard
- ✅ **Task Creation & Assignment** - Create tasks with dropdowns for employees, categories, and priorities
- 📊 **Employee Overview** - View all employees with color-coded task statistics
- 🎨 **Beautiful UI** - Glass-morphism cards with gradient animations
- 📈 **Real-time Updates** - Instant reflection of task changes
- 🔄 **Dynamic Management** - Assign tasks to any of 10 employees

</td>
<td width="50%">

### 👤 Employee Dashboard
- 📋 **Task Categories** - View tasks by status (New, Active, Completed, Failed)
- 🎯 **Interactive Cards** - Color-coded task cards with smooth animations
- ⚡ **Task Actions** - Accept, Complete, or Fail tasks with one click
- 📊 **Statistics** - Visual task count cards with hover effects
- 🔔 **Status Updates** - Real-time task state management

</td>
  </tr>
</table>

## 🎨 UI Highlights

- 🌈 **Stunning Gradients** - Purple, blue, cyan, and emerald color schemes
- 💎 **Glass-morphism** - Modern frosted glass effects throughout
- ✨ **Smooth Animations** - Hover effects, scale transitions, and floating orbs
- 🎭 **Responsive Design** - Perfect on desktop, tablet, and mobile
- 🌙 **Dark Theme** - Easy on the eyes with beautiful contrasts
- 🎪 **Custom Animations** - Wave emoji, gradient text, pulse effects

## 🛠️ Tech Stack

<div align="center">

| Frontend | Styling | Build Tool | State Management |
|:--------:|:-------:|:----------:|:---------------:|
| ![React](https://img.shields.io/badge/-React-61DAFB?style=flat-square&logo=react&logoColor=black) | ![Tailwind](https://img.shields.io/badge/-Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white) | ![Vite](https://img.shields.io/badge/-Vite-646CFF?style=flat-square&logo=vite&logoColor=white) | ![Context API](https://img.shields.io/badge/-Context_API-61DAFB?style=flat-square&logo=react&logoColor=black) |

</div>

### Core Technologies
- **React 18+** - Modern React with Hooks (useState, useEffect, useContext)
- **Vite 7.2.5** - Lightning-fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework with custom animations
- **Context API** - Global state management for authentication and data
- **LocalStorage** - Persistent data storage in the browser

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Quick Start

```bash
# Clone the repository
git clone https://github.com/mikeydebug/Employee-Management-System.git

# Navigate to project directory
cd Employee-Management-System

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The application will be available at `http://localhost:5173`

## 🎮 Usage

### Login Credentials

#### 👑 Admin Access
```
Email: admin@me.com
Password: 123
```

#### 👤 Employee Access
```
Email: a@a.com (or any other employee email)
Password: 123
```

### Admin Workflow

1. **Login** with admin credentials
2. **Create Task** - Fill in task details:
   - Task Title
   - Description
   - Date
   - Assign to Employee (dropdown)
   - Category (Design, Development, Testing, etc.)
   - Priority (High, Medium, Low)
3. **View All Employees** - See color-coded task counts
4. **Monitor Progress** - Track employee task completion

### Employee Workflow

1. **Login** with employee credentials
2. **View Dashboard** - See task statistics at a glance
3. **New Tasks** - Accept tasks assigned to you
4. **Active Tasks** - Mark as completed or failed
5. **Track Progress** - View completed and failed tasks

## 📂 Project Structure

```
employee-management-system/
├── public/               # Static assets
├── src/
│   ├── assets/          # Images, icons
│   ├── components/
│   │   ├── Auth/
│   │   │   └── Login.jsx        # Premium login page
│   │   ├── Dashboard/
│   │   │   ├── AdminDashboard.jsx
│   │   │   └── EmployeeDashboard.jsx
│   │   ├── TaskList/
│   │   │   ├── TaskList.jsx
│   │   │   ├── NewTask.jsx      # Blue themed
│   │   │   ├── AcceptTask.jsx   # Yellow themed
│   │   │   ├── CompleteTask.jsx # Green themed
│   │   │   └── FailedTask.jsx   # Red themed
│   │   └── others/
│   │       ├── Header.jsx       # Gradient header with logout
│   │       ├── CreatTask.jsx    # Admin task creation form
│   │       ├── AllTasks.jsx     # Employee overview table
│   │       └── TaskListNumbers.jsx  # Statistics cards
│   ├── context/
│   │   └── AuthProvider.jsx    # Global state management
│   ├── utils/
│   │   └── localstorage.jsx    # 10 employee data with tasks
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # Entry point
│   └── index.css               # Custom animations & styles
├── eslint.config.js
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## 🎨 Color Palette

```css
Primary: #10b981 (Emerald)
Secondary: #06b6d4 (Cyan)
Accent: #3b82f6 (Blue)
Highlight: #8b5cf6 (Purple)

Task Status Colors:
- New: #3b82f6 (Blue)
- Active: #eab308 (Yellow)
- Completed: #10b981 (Green)
- Failed: #ef4444 (Red)
```

## ✨ Features Showcase

### 🎯 Task Management
- **Smart Categorization** - Automatic task organization by status
- **One-Click Actions** - Accept, complete, or fail tasks instantly
- **Visual Feedback** - Color-coded cards for quick identification
- **Persistent Storage** - Tasks saved in localStorage

### 🎨 UI/UX Excellence
- **Animated Backgrounds** - Floating orbs with pulse effects
- **Hover Interactions** - Scale transforms and glow effects
- **Gradient Text** - Animated gradient backgrounds
- **Glass Cards** - Frosted glass effect with blur
- **Custom Scrollbars** - Themed scrollbars matching the design

### 🔐 Authentication
- **Role-Based Access** - Separate dashboards for admin and employees
- **Session Persistence** - Stay logged in after page refresh
- **Secure Logout** - Clear session and return to login

## 🚀 Performance

- ⚡ **Fast Load Times** - Optimized with Vite
- 🎯 **Minimal Bundle Size** - Code-splitting and tree-shaking
- 🔄 **Smooth Animations** - Hardware-accelerated CSS transforms
- 💾 **Efficient Storage** - Smart localStorage management
- 📱 **Mobile Optimized** - Responsive design for all devices

## 🤝 Contributing

Contributions are what make the open-source community amazing! Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Future Enhancements

- [ ] Backend integration with REST API
- [ ] Real-time notifications using WebSockets
- [ ] Task filtering and search functionality
- [ ] Export reports (PDF, Excel)
- [ ] Employee performance analytics
- [ ] Dark/Light theme toggle
- [ ] Multi-language support
- [ ] Task comments and attachments
- [ ] Calendar view for tasks
- [ ] Email notifications

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 👨‍💻 Developer

**Your Name**
- GitHub: [@mikeydebug](https://github.com/mikerdebug)
- LinkedIn: [Your Name](https://www.linkedin.com/in/mayank-soni-2580a9337/)
- Email: your.email@example.com

## 🙏 Acknowledgments

- [React Documentation](https://reactjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vitejs.dev/)
- [Heroicons](https://heroicons.com/)
- [Shields.io](https://shields.io/) for badges

---

<div align="center">

### ⭐ Star this repo if you find it helpful!

**Made with ❤️ and React**

</div>
